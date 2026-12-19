<?php
require_once __DIR__ . '/db.php';

$pdo = get_db();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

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

function sanitize_profile_payload(array $input, array $defaultProfile): array
{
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
        'id' => 1,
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

if (
    PHP_SAPI === 'cli'
    && (!isset($_SERVER['SCRIPT_FILENAME']) || realpath((string) $_SERVER['SCRIPT_FILENAME']) !== __FILE__)
) {
    return;
}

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
            $sanitized = sanitize_profile_payload($input, $defaultProfile);
            json_response([
                'ok' => true,
                'db_connected' => false,
                'persisted' => false,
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
                'recipe_id' => (int) $input['recipe_id'],
                'message' => 'บันทึกประวัติการทำอาหารในโหมดออฟไลน์แล้ว',
            ]);
        }

        json_response(['ok' => false, 'db_connected' => false, 'error' => 'คำสั่งไม่ถูกต้อง'], 400);
    }

    json_response([
        'ok' => true,
        'db_connected' => false,
        'profile' => $defaultProfile,
        'saved_recipes' => [],
        'cooking_history' => [],
    ]);
}

try {
    $userId = 1;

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
            $sanitized = sanitize_profile_payload($input, $defaultProfile);
            $allergiesJson = json_encode($sanitized['allergies'], JSON_UNESCAPED_UNICODE);
            $appliancesJson = json_encode($sanitized['appliances'], JSON_UNESCAPED_UNICODE);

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
                $userId,
                $sanitized['display_name'],
                $sanitized['default_spice'],
                $allergiesJson,
                $appliancesJson,
            ]);

            json_response([
                'ok' => true,
                'db_connected' => true,
                'persisted' => true,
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
                'recipe_id' => $recipeId,
                'message' => 'บันทึกลงประวัติที่เคยทำแล้ว',
            ]);
        }

        json_response(['ok' => false, 'db_connected' => true, 'error' => 'คำสั่งไม่ถูกต้อง'], 400);
    }

    $profStmt = $pdo->prepare('SELECT * FROM user_profiles WHERE id = ? LIMIT 1');
    $profStmt->execute([$userId]);
    $profileRow = $profStmt->fetch();

    if ($profileRow) {
        $allergiesDecoded = json_decode((string) ($profileRow['allergies_json'] ?? '[]'), true);
        $appliancesDecoded = json_decode((string) ($profileRow['appliances_json'] ?? '[]'), true);
        $profile = [
            'id' => (int) $profileRow['id'],
            'display_name' => (string) ($profileRow['display_name'] ?? $defaultProfile['display_name']),
            'default_spice' => (string) ($profileRow['default_spice'] ?? $defaultProfile['default_spice']),
            'allergies' => is_array($allergiesDecoded) ? array_values($allergiesDecoded) : [],
            'appliances' => is_array($appliancesDecoded) ? array_values($appliancesDecoded) : [],
        ];
        if (isset($profileRow['updated_at'])) {
            $profile['updated_at'] = $profileRow['updated_at'];
        }
    } else {
        $profile = $defaultProfile;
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
        'profile' => $profile,
        'saved_recipes' => $saved,
        'cooking_history' => $history,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'db_connected' => true, 'error' => 'ไม่สามารถอ่านข้อมูลโปรไฟล์ได้'], 500);
}
