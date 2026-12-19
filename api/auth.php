<?php
require_once __DIR__ . '/db.php';

function start_app_session(): void
{
    if (session_status() !== PHP_SESSION_NONE) {
        return;
    }
    if (headers_sent()) {
        return;
    }

    $isHttps = (
        (!empty($_SERVER['HTTPS']) && strtolower((string) $_SERVER['HTTPS']) !== 'off')
        || ((int) ($_SERVER['SERVER_PORT'] ?? 0) === 443)
        || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower((string) $_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https')
    );

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_start();
}

function get_authenticated_user_id(): ?int
{
    if (isset($_SESSION['user_id']) && is_numeric($_SESSION['user_id']) && (int) $_SESSION['user_id'] > 0) {
        return (int) $_SESSION['user_id'];
    }
    return null;
}

function is_authenticated_session(): bool
{
    return get_authenticated_user_id() !== null;
}

function resolve_session_user_id(): int
{
    $authUserId = get_authenticated_user_id();
    return $authUserId !== null ? $authUserId : 1;
}

function clear_app_session(): void
{
    $_SESSION = [];

    if (ini_get('session.use_cookies') && !headers_sent()) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            [
                'expires' => time() - 42000,
                'path' => $params['path'] ?? '/',
                'domain' => $params['domain'] ?? '',
                'secure' => (bool) ($params['secure'] ?? false),
                'httponly' => (bool) ($params['httponly'] ?? true),
                'samesite' => $params['samesite'] ?? 'Lax',
            ]
        );
    }

    if (session_status() === PHP_SESSION_ACTIVE) {
        session_destroy();
    }
}

function format_auth_user_row(array $row): array
{
    $allergiesDecoded = json_decode((string) ($row['allergies_json'] ?? '[]'), true);
    $appliancesDecoded = json_decode((string) ($row['appliances_json'] ?? '[]'), true);
    $email = isset($row['email']) && trim((string) $row['email']) !== ''
        ? (string) $row['email']
        : null;

    return [
        'id' => (int) ($row['id'] ?? 0),
        'email' => $email,
        'display_name' => (string) ($row['display_name'] ?? 'เชฟประจำบ้าน'),
        'default_spice' => (string) ($row['default_spice'] ?? 'medium'),
        'allergies' => is_array($allergiesDecoded) ? array_values($allergiesDecoded) : [],
        'appliances' => is_array($appliancesDecoded) ? array_values($appliancesDecoded) : [],
    ];
}

function fetch_auth_user_by_id(PDO $pdo, int $userId): ?array
{
    if ($userId <= 0) {
        return null;
    }

    $stmt = $pdo->prepare(
        'SELECT id, email, display_name, default_spice, allergies_json, appliances_json
         FROM user_profiles
         WHERE id = ?
         LIMIT 1'
    );
    $stmt->execute([$userId]);
    $row = $stmt->fetch();

    return $row ? format_auth_user_row($row) : null;
}

function validate_register_payload(array $input): array
{
    $displayName = trim((string) ($input['display_name'] ?? ''));
    if ($displayName === '') {
        return ['ok' => false, 'error' => 'กรุณากรอกชื่อแสดงผล'];
    }
    $nameLength = function_exists('mb_strlen') ? mb_strlen($displayName, 'UTF-8') : strlen($displayName);
    if ($nameLength > 120) {
        return ['ok' => false, 'error' => 'ชื่อแสดงผลต้องไม่เกิน 120 ตัวอักษร'];
    }

    $email = strtolower(trim((string) ($input['email'] ?? '')));
    if ($email === '' || strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return ['ok' => false, 'error' => 'รูปแบบอีเมลไม่ถูกต้อง'];
    }

    $password = (string) ($input['password'] ?? '');
    if (strlen($password) < 6) {
        return ['ok' => false, 'error' => 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'];
    }
    if (strlen($password) > 200) {
        return ['ok' => false, 'error' => 'รหัสผ่านยาวเกินกำหนด'];
    }

    return [
        'ok' => true,
        'data' => [
            'display_name' => $displayName,
            'email' => $email,
            'password' => $password,
        ],
    ];
}

// Allow api/profile.php and CLI tests to include helpers without executing the endpoint handler
$isDirectAuthRequest = isset($_SERVER['SCRIPT_FILENAME'])
    && realpath((string) $_SERVER['SCRIPT_FILENAME']) === realpath(__FILE__);
if (!$isDirectAuthRequest) {
    return;
}

start_app_session();

$pdo = get_db();
$method = strtoupper((string) ($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$input = [];
if ($method === 'POST') {
    $rawBody = (string) file_get_contents('php://input');
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $input = $decoded;
    } elseif (!empty($_POST) && is_array($_POST)) {
        $input = $_POST;
    }
}

$action = strtolower(trim((string) ($input['action'] ?? ($_GET['action'] ?? ($method === 'GET' ? 'me' : '')))));

if (!$pdo) {
    if ($method === 'POST' && $action === 'logout') {
        clear_app_session();
    }
    json_response([
        'ok' => true,
        'db_connected' => false,
        'authenticated' => false,
        'user' => null,
        'message' => 'ยังไม่เชื่อมต่อ MySQL (กำลังใช้งานในโหมดทดลองเล่น)',
    ]);
}

try {
    if ($method === 'GET' || $action === 'me') {
        $sessionUserId = get_authenticated_user_id();
        if ($sessionUserId !== null) {
            $user = fetch_auth_user_by_id($pdo, $sessionUserId);
            if ($user !== null) {
                json_response([
                    'ok' => true,
                    'db_connected' => true,
                    'authenticated' => true,
                    'user' => $user,
                ]);
            }
            unset($_SESSION['user_id']);
        }

        json_response([
            'ok' => true,
            'db_connected' => true,
            'authenticated' => false,
            'user' => null,
        ]);
    }

    if ($method !== 'POST') {
        json_response([
            'ok' => false,
            'db_connected' => true,
            'authenticated' => is_authenticated_session(),
            'error' => 'Method ไม่ถูกต้อง',
        ], 405);
    }

    if ($action === 'register') {
        $validation = validate_register_payload($input);
        if (!$validation['ok']) {
            json_response([
                'ok' => false,
                'db_connected' => true,
                'authenticated' => false,
                'error' => $validation['error'],
            ], 400);
        }

        $displayName = $validation['data']['display_name'];
        $email = $validation['data']['email'];
        $password = $validation['data']['password'];

        $checkStmt = $pdo->prepare('SELECT id FROM user_profiles WHERE email = ? LIMIT 1');
        $checkStmt->execute([$email]);
        if ($checkStmt->fetch()) {
            json_response([
                'ok' => false,
                'db_connected' => true,
                'authenticated' => false,
                'error' => 'อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่นหรือเข้าสู่ระบบ',
            ], 409);
        }

        $passwordHash = password_hash($password, PASSWORD_DEFAULT);

        try {
            $insertStmt = $pdo->prepare(
                'INSERT INTO user_profiles (email, password_hash, display_name, default_spice, allergies_json, appliances_json)
                 VALUES (?, ?, ?, ?, ?, ?)'
            );
            $insertStmt->execute([
                $email,
                $passwordHash,
                $displayName,
                'medium',
                '[]',
                '[]',
            ]);
        } catch (PDOException $e) {
            if ((string) $e->getCode() === '23000') {
                json_response([
                    'ok' => false,
                    'db_connected' => true,
                    'authenticated' => false,
                    'error' => 'อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่นหรือเข้าสู่ระบบ',
                ], 409);
            }
            throw $e;
        }

        $newUserId = (int) $pdo->lastInsertId();
        if (session_status() === PHP_SESSION_ACTIVE) {
            session_regenerate_id(true);
        }
        $_SESSION['user_id'] = $newUserId;

        $user = fetch_auth_user_by_id($pdo, $newUserId) ?? [
            'id' => $newUserId,
            'email' => $email,
            'display_name' => $displayName,
            'default_spice' => 'medium',
            'allergies' => [],
            'appliances' => [],
        ];

        json_response([
            'ok' => true,
            'db_connected' => true,
            'authenticated' => true,
            'user' => $user,
            'message' => 'สมัครสมาชิกและเข้าสู่ระบบเรียบร้อยแล้ว',
        ], 201);
    }

    if ($action === 'login') {
        $email = strtolower(trim((string) ($input['email'] ?? '')));
        $password = (string) ($input['password'] ?? '');

        if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            json_response([
                'ok' => false,
                'db_connected' => true,
                'authenticated' => false,
                'error' => 'กรุณากรอกอีเมลและรหัสผ่านให้ถูกต้อง',
            ], 400);
        }

        $stmt = $pdo->prepare(
            'SELECT id, email, password_hash, display_name, default_spice, allergies_json, appliances_json
             FROM user_profiles
             WHERE email = ?
             LIMIT 1'
        );
        $stmt->execute([$email]);
        $row = $stmt->fetch();

        if (
            !$row
            || empty($row['password_hash'])
            || !password_verify($password, (string) $row['password_hash'])
        ) {
            json_response([
                'ok' => false,
                'db_connected' => true,
                'authenticated' => false,
                'error' => 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
            ], 401);
        }

        if (session_status() === PHP_SESSION_ACTIVE) {
            session_regenerate_id(true);
        }
        $_SESSION['user_id'] = (int) $row['id'];

        json_response([
            'ok' => true,
            'db_connected' => true,
            'authenticated' => true,
            'user' => format_auth_user_row($row),
            'message' => 'เข้าสู่ระบบเรียบร้อยแล้ว',
        ]);
    }

    if ($action === 'logout') {
        clear_app_session();
        json_response([
            'ok' => true,
            'db_connected' => true,
            'authenticated' => false,
            'user' => null,
            'message' => 'ออกจากระบบแล้ว',
        ]);
    }

    json_response([
        'ok' => false,
        'db_connected' => true,
        'authenticated' => is_authenticated_session(),
        'error' => 'คำสั่งไม่ถูกต้อง',
    ], 400);
} catch (Throwable $e) {
    json_response([
        'ok' => false,
        'db_connected' => true,
        'authenticated' => false,
        'error' => 'ไม่สามารถดำเนินการระบบสมาชิกได้ กรุณาตรวจสอบการอัปเดตฐานข้อมูล schema.sql',
    ], 500);
}
