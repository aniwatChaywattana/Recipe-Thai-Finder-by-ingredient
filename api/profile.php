<?php
require_once __DIR__ . '/db.php';

$pdo = get_db();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if (!$pdo) {
    json_response([
        'ok' => true,
        'db_connected' => false,
        'profile' => [
            'id' => 1,
            'display_name' => 'เชฟประจำบ้าน',
            'default_spice' => 'all',
            'allergies' => [],
            'appliances' => ['pan', 'airfryer', 'microwave'],
        ],
        'saved_recipes' => [],
        'cooking_history' => [],
    ]);
}

try {
    $userId = 1;

    if ($method === 'POST') {
        $input = json_decode((string) file_get_contents('php://input'), true) ?: [];
        $action = $input['action'] ?? '';

        if ($action === 'update_settings') {
            $displayName = trim((string) ($input['display_name'] ?? 'เชฟประจำบ้าน'));
            $defaultSpice = (string) ($input['default_spice'] ?? 'all');
            $allergies = json_encode($input['allergies'] ?? [], JSON_UNESCAPED_UNICODE);
            $appliances = json_encode($input['appliances'] ?? ['pan'], JSON_UNESCAPED_UNICODE);

            $stmt = $pdo->prepare(
                'UPDATE user_profiles
                 SET display_name = ?, default_spice = ?, allergies_json = ?, appliances_json = ?
                 WHERE id = ?'
            );
            $stmt->execute([$displayName, $defaultSpice, $allergies, $appliances, $userId]);
            json_response(['ok' => true, 'message' => 'บันทึกการตั้งค่าแล้ว']);
        }

        if ($action === 'toggle_save' && isset($input['recipe_id'])) {
            $recipeId = (int) $input['recipe_id'];
            $check = $pdo->prepare('SELECT id FROM saved_recipes WHERE user_id = ? AND recipe_id = ?');
            $check->execute([$userId, $recipeId]);
            if ($check->fetch()) {
                $del = $pdo->prepare('DELETE FROM saved_recipes WHERE user_id = ? AND recipe_id = ?');
                $del->execute([$userId, $recipeId]);
                json_response(['ok' => true, 'saved' => false]);
            } else {
                $ins = $pdo->prepare('INSERT INTO saved_recipes (user_id, recipe_id) VALUES (?, ?)');
                $ins->execute([$userId, $recipeId]);
                json_response(['ok' => true, 'saved' => true]);
            }
        }

        if ($action === 'log_cooked' && isset($input['recipe_id'])) {
            $recipeId = (int) $input['recipe_id'];
            $note = isset($input['note']) ? trim((string) $input['note']) : null;
            $ins = $pdo->prepare('INSERT INTO cooking_history (user_id, recipe_id, note) VALUES (?, ?, ?)');
            $ins->execute([$userId, $recipeId, $note]);
            json_response(['ok' => true, 'message' => 'บันทึกลงประวัติที่เคยทำแล้ว']);
        }

        json_response(['ok' => false, 'error' => 'คำสั่งไม่ถูกต้อง'], 400);
    }

    $profStmt = $pdo->prepare('SELECT * FROM user_profiles WHERE id = ? LIMIT 1');
    $profStmt->execute([$userId]);
    $profile = $profStmt->fetch() ?: [
        'id' => 1,
        'display_name' => 'เชฟประจำบ้าน',
        'default_spice' => 'all',
        'allergies_json' => '[]',
        'appliances_json' => '["pan","airfryer","microwave"]',
    ];

    $profile['allergies'] = json_decode((string) ($profile['allergies_json'] ?? '[]'), true) ?: [];
    $profile['appliances'] = json_decode((string) ($profile['appliances_json'] ?? '[]'), true) ?: [];
    unset($profile['allergies_json'], $profile['appliances_json']);

    $savedStmt = $pdo->prepare(
        'SELECT r.id, r.slug, r.title_th, r.image_url, r.prep_minutes, r.calories, r.spice_level, sr.created_at AS saved_at
         FROM saved_recipes sr
         INNER JOIN recipes r ON r.id = sr.recipe_id
         WHERE sr.user_id = ?
         ORDER BY sr.created_at DESC'
    );
    $savedStmt->execute([$userId]);
    $saved = $savedStmt->fetchAll();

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
    $history = $histStmt->fetchAll();

    json_response([
        'ok' => true,
        'db_connected' => true,
        'profile' => $profile,
        'saved_recipes' => $saved,
        'cooking_history' => $history,
    ]);
} catch (Throwable $e) {
    json_response(['ok' => false, 'error' => 'ไม่สามารถอ่านข้อมูลโปรไฟล์ได้'], 500);
}
