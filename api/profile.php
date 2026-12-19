<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

$defaultProfile = [
    'id' => 1,
    'display_name' => 'คุณอนิวัฒน์ · เชฟประจำบ้าน',
    'default_spice' => 'medium',
    'allergies' => ['ไม่ทานเนื้อวัว'],
    'appliances' => ['pan', 'airfryer'],
];

function sanitize_string_list($raw, array $fallback = []): array
{
    if (is_string($raw)) {
        $raw = explode(',', $raw);
    }
    if (!is_array($raw)) {
        return $fallback;
    }
    $clean = [];
    foreach ($raw as $item) {
        if (!is_scalar($item)) {
            continue;
        }
        $val = trim((string) $item);
        if ($val !== '') {
            $clean[] = $val;
        }
    }
    return array_values(array_unique($clean));
}

function sanitize_profile_payload(array $input, array $defaultProfile, int $userId = 1): array
{
    $resolvedUserId = $userId > 0 ? $userId : 1;
    $allowedSpices = ['all', 'none', 'mild', 'medium', 'hot'];
    $displayName = trim((string) ($input['display_name'] ?? $defaultProfile['display_name']));
    if ($displayName === '') {
        $displayName = $defaultProfile['display_name'];
    }
    if (mb_strlen($displayName) > 120) {
        $displayName = mb_substr($displayName, 0, 120);
    }

    $defaultSpice = strtolower(trim((string) ($input['default_spice'] ?? $defaultProfile['default_spice'])));
    if (!in_array($defaultSpice, $allowedSpices, true)) {
        $defaultSpice = $defaultProfile['default_spice'];
    }

    $allergies = array_key_exists('allergies', $input)
        ? sanitize_string_list($input['allergies'], [])
        : $defaultProfile['allergies'];

    $appliances = array_key_exists('appliances', $input)
        ? sanitize_string_list($input['appliances'], [])
        : $defaultProfile['appliances'];

    return [
        'id' => $resolvedUserId,
        'display_name' => $displayName,
        'default_spice' => $defaultSpice,
        'allergies' => $allergies,
        'appliances' => $appliances,
    ];
}

function parse_desired_saved_state(array $input): ?bool
{
    if (!array_key_exists('saved', $input) || $input['saved'] === null) {
        return null;
    }

    $raw = $input['saved'];
    if (is_bool($raw)) {
        return $raw;
    }
    if (is_int($raw)) {
        return $raw !== 0;
    }
    if (is_string($raw)) {
        $parsed = filter_var($raw, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        if ($parsed !== null) {
            return $parsed;
        }
    }

    return (bool) $raw;
}

function apply_toggle_save(PDO $pdo, int $userId, int $recipeId, array $input): bool
{
    $desiredSaved = parse_desired_saved_state($input);

    if ($desiredSaved === true) {
        $ins = $pdo->prepare('INSERT IGNORE INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)');
        $ins->execute([$userId, $recipeId]);
        return true;
    }

    if ($desiredSaved === false) {
        $del = $pdo->prepare('DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?');
        $del->execute([$userId, $recipeId]);
        return false;
    }

    $check = $pdo->prepare('SELECT id FROM saved_recipes WHERE user_id = ? AND recipe_id = ?');
    $check->execute([$userId, $recipeId]);
    if ($check->fetch()) {
        $del = $pdo->prepare('DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?');
        $del->execute([$userId, $recipeId]);
        return false;
    }

    $ins = $pdo->prepare('INSERT IGNORE INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)');
    $ins->execute([$userId, $recipeId]);
    return true;
}

function load_user_profile_row(PDO $pdo, int $userId): ?array
{
    if ($userId <= 0) {
        return null;
    }

    $stmt = $pdo->prepare('SELECT * FROM user_profiles WHERE id = ? LIMIT 1');
    $stmt->execute([$userId]);
    $row = $stmt->fetch();

    return is_array($row) ? $row : null;
}

function format_profile_from_row(array $profileRow, array $defaultProfile, bool $includeEmail = false): array
{
    $allergiesDecoded = json_decode((string) ($profileRow['allergies_json'] ?? '[]'), true);
    $appliancesDecoded = json_decode((string) ($profileRow['appliances_json'] ?? '[]'), true);
    $profile = [
        'id' => (int) $profileRow['id'],
        'display_name' => (string) ($profileRow['display_name'] ?? $defaultProfile['display_name']),
        'default_spice' => (string) ($profileRow['default_spice'] ?? $defaultProfile['default_spice']),
        'allergies' => is_array($allergiesDecoded) ? array_values($allergiesDecoded) : [],
        'appliances' => is_array($appliancesDecoded) ? array_values($appliancesDecoded) : [],
    ];
    if ($includeEmail && isset($profileRow['email']) && trim((string) $profileRow['email']) !== '') {
        $profile['email'] = (string) $profileRow['email'];
    }
    if (isset($profileRow['updated_at'])) {
        $profile['updated_at'] = $profileRow['updated_at'];
    }
    return $profile;
}

function save_user_profile_settings(PDO $pdo, int $userId, array $sanitized): void
{
    $allergiesJson = json_encode($sanitized['allergies'], JSON_UNESCAPED_UNICODE);
    $appliancesJson = json_encode($sanitized['appliances'], JSON_UNESCAPED_UNICODE);

    if ($userId === 1) {
        $stmt = $pdo->prepare(
            'INSERT INTO user_profiles (id, display_name, default_spice, allergies_json, appliances_json)
             VALUES (?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               display_name = VALUES(display_name),
               default_spice = VALUES(default_spice),
               allergies_json = VALUES(allergies_json),
               appliances_json = VALUES(appliances_json)'
        );
        $stmt->execute([
            1,
            $sanitized['display_name'],
            $sanitized['default_spice'],
            $allergiesJson,
            $appliancesJson,
        ]);
        return;
    }

    $stmt = $pdo->prepare(
        'UPDATE user_profiles
         SET display_name = ?, default_spice = ?, allergies_json = ?, appliances_json = ?
         WHERE id = ?'
    );
    $stmt->execute([
        $sanitized['display_name'],
        $sanitized['default_spice'],
        $allergiesJson,
        $appliancesJson,
        $userId,
    ]);
}

if (
    PHP_SAPI === 'cli'
    && (!isset($_SERVER['SCRIPT_FILENAME']) || realpath((string) $_SERVER['SCRIPT_FILENAME']) !== realpath(__FILE__))
) {
    return;
}

start_app_session();

$pdo = get_db();
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));

if (!$pdo) {
    if ($method === 'POST') {
        $input = json_decode((string) file_get_contents('php://input'), true);
        if (!is_array($input)) {
            $input = [];
        }
        $action = (string) ($input['action'] ?? '');

        if (
            $action === 'update_settings'
            || ($action === '' && (
                array_key_exists('display_name', $input)
                || array_key_exists('default_spice', $input)
                || array_key_exists('allergies', $input)
                || array_key_exists('appliances', $input)
            ))
        ) {
            $sanitized = sanitize_profile_payload($input, $defaultProfile, 1);
            json_response([
                'ok' => true,
                'db_connected' => false,
                'persisted' => false,
                'authenticated' => false,
                'email' => null,
                'profile' => $sanitized,
                'message' => 'บันทึกการตั้งค่าแล้ว (โหมดออฟไลน์ ยังไม่เชื่อมต่อ MySQL)',
            ]);
        }

        if ($action === 'toggle_save' && isset($input['recipe_id'])) {
            $desiredSaved = parse_desired_saved_state($input);
            json_response([
                'ok' => true,
                'db_connected' => false,
                'persisted' => false,
                'authenticated' => false,
                'email' => null,
                'recipe_id' => (int) $input['recipe_id'],
                'saved' => $desiredSaved !== null ? $desiredSaved : true,
                'message' => 'อัปเดตรายการบันทึกในโหมดออฟไลน์แล้ว',
            ]);
        }

        if ($action === 'log_cooked' && isset($input['recipe_id'])) {
            json_response([
                'ok' => true,
                'db_connected' => false,
                'persisted' => false,
                'authenticated' => false,
                'email' => null,
                'recipe_id' => (int) $input['recipe_id'],
                'message' => 'บันทึกประวัติการทำอาหารในโหมดออฟไลน์แล้ว',
            ]);
        }

        json_response(['ok' => false, 'db_connected' => false, 'authenticated' => false, 'error' => 'คำสั่งไม่ถูกต้อง'], 400);
    }

    json_response([
        'ok' => true,
        'db_connected' => false,
        'authenticated' => false,
        'email' => null,
        'profile' => $defaultProfile,
        'saved_recipes' => [],
        'cooking_history' => [],
    ]);
}

try {
    $authenticated = isset($_SESSION['user_id']) && (int) $_SESSION['user_id'] > 0;
    $userId = $authenticated ? (int) $_SESSION['user_id'] : 1;

    $profileRow = load_user_profile_row($pdo, $userId);
    if ($authenticated && !$profileRow) {
        unset($_SESSION['user_id']);
        $authenticated = false;
        $userId = 1;
        $profileRow = load_user_profile_row($pdo, $userId);
    }

    $userEmail = ($authenticated && $profileRow && isset($profileRow['email']) && trim((string) $profileRow['email']) !== '')
        ? (string) $profileRow['email']
        : null;

    if ($method === 'POST') {
        $input = json_decode((string) file_get_contents('php://input'), true);
        if (!is_array($input)) {
            $input = [];
        }
        $action = (string) ($input['action'] ?? '');

        if (
            $action === 'update_settings'
            || ($action === '' && (
                array_key_exists('display_name', $input)
                || array_key_exists('default_spice', $input)
                || array_key_exists('allergies', $input)
                || array_key_exists('appliances', $input)
            ))
        ) {
            $baseProfile = $profileRow
                ? format_profile_from_row($profileRow, $defaultProfile, $authenticated)
                : $defaultProfile;
            $sanitized = sanitize_profile_payload($input, $baseProfile, $userId);
            save_user_profile_settings($pdo, $userId, $sanitized);

            if ($authenticated && $userEmail !== null) {
                $sanitized['email'] = $userEmail;
            }

            json_response([
                'ok' => true,
                'db_connected' => true,
                'persisted' => true,
                'authenticated' => $authenticated,
                'email' => $userEmail,
                'profile' => $sanitized,
                'message' => 'บันทึกการตั้งค่าแล้ว',
            ]);
        }

        if ($action === 'toggle_save' && isset($input['recipe_id'])) {
            $recipeId = (int) $input['recipe_id'];
            $saved = apply_toggle_save($pdo, $userId, $recipeId, $input);
            json_response([
                'ok' => true,
                'db_connected' => true,
                'persisted' => true,
                'authenticated' => $authenticated,
                'email' => $userEmail,
                'recipe_id' => $recipeId,
                'saved' => $saved,
            ]);
        }

        if ($action === 'log_cooked' && isset($input['recipe_id'])) {
            $recipeId = (int) $input['recipe_id'];
            $note = isset($input['note']) ? trim((string) $input['note']) : null;
            if ($note === '') {
                $note = null;
            }
            $ins = $pdo->prepare('INSERT INTO cooking_history (user_id, recipe_id, note) VALUES (?, ?, ?)');
            $ins->execute([$userId, $recipeId, $note]);
            json_response([
                'ok' => true,
                'db_connected' => true,
                'persisted' => true,
                'authenticated' => $authenticated,
                'email' => $userEmail,
                'recipe_id' => $recipeId,
                'message' => 'บันทึกลงประวัติที่เคยทำแล้ว',
            ]);
        }

        json_response([
            'ok' => false,
            'db_connected' => true,
            'authenticated' => $authenticated,
            'email' => $userEmail,
            'error' => 'คำสั่งไม่ถูกต้อง',
        ], 400);
    }

    if ($profileRow) {
        $profile = format_profile_from_row($profileRow, $defaultProfile, $authenticated);
    } else {
        $profile = $defaultProfile;
        $profile['id'] = $userId;
    }

    $savedStmt = $pdo->prepare(
        'SELECT r.id, r.slug, r.title_th, r.image_url, r.prep_minutes, r.calories, r.spice_level, sr.created_at AS saved_at
         FROM saved_recipes sr
         INNER JOIN recipes r ON r.id = sr.recipe_id
         WHERE sr.user_id = ?
         ORDER BY sr.created_at DESC'
    );
    $savedStmt->execute([$userId]);
    $saved = array_map(static function (array $row): array {
        $row['id'] = (int) $row['id'];
        $row['prep_minutes'] = (int) $row['prep_minutes'];
        $row['calories'] = (int) $row['calories'];
        return $row;
    }, $savedStmt->fetchAll());

    $histStmt = $pdo->prepare(
        'SELECT ch.id AS history_id, ch.cooked_at, ch.note,
                r.id, r.slug, r.title_th, r.image_url, r.prep_minutes, r.calories, r.spice_level
         FROM cooking_history ch
         INNER JOIN recipes r ON r.id = ch.recipe_id
         WHERE ch.user_id = ?
         ORDER BY ch.cooked_at DESC
         LIMIT 50'
    );
    $histStmt->execute([$userId]);
    $history = array_map(static function (array $row): array {
        $row['history_id'] = (int) $row['history_id'];
        $row['id'] = (int) $row['id'];
        $row['prep_minutes'] = (int) $row['prep_minutes'];
        $row['calories'] = (int) $row['calories'];
        return $row;
    }, $histStmt->fetchAll());

    json_response([
        'ok' => true,
        'db_connected' => true,
        'authenticated' => $authenticated,
        'email' => $userEmail,
        'profile' => $profile,
        'saved_recipes' => $saved,
        'cooking_history' => $history,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'db_connected' => true, 'error' => 'ไม่สามารถอ่านข้อมูลโปรไฟล์ได้'], 500);
}
