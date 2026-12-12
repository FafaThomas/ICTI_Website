<?php
/*
 * Contact form handler for the iControlTech website.
 *
 * - Answers the page's script with JSON, and a form posted without JavaScript
 *   with a short HTML page.
 * - Never puts visitor input into mail headers unchecked: mail goes From a fixed
 *   company address, and the visitor's address is only used as Reply-To after
 *   validation.
 * - Mail settings live outside the web root. See mail-config.example.php.
 */

const RECIPIENT = 'support@icontroltech.com';
const CATEGORIES = ['Inquiry', 'Support'];
const SECONDS_BETWEEN_MESSAGES = 60;

date_default_timezone_set('Asia/Manila');

$wantsJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond(int $status, bool $ok, string $message, array $errors = []): void
{
    global $wantsJson;
    http_response_code($status);
    header('Cache-Control: no-store');

    if ($wantsJson) {
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(['ok' => $ok, 'message' => $message, 'errors' => (object) $errors]);
        exit;
    }

    header('Content-Type: text/html; charset=UTF-8');
    $text = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    $list = '';
    foreach ($errors as $error) {
        $list .= '<li>' . htmlspecialchars($error, ENT_QUOTES, 'UTF-8') . '</li>';
    }
    if ($list !== '') {
        $list = '<ul>' . $list . '</ul>';
    }
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<title>Contact | IControlTech Inc.</title>'
        . '<style>body{font-family:Roboto,Arial,sans-serif;color:#333;max-width:36rem;margin:15vh auto;padding:0 16px;line-height:1.6}'
        . 'a{color:#001E5E;font-weight:700}</style></head><body>'
        . '<p>' . $text . '</p>' . $list
        . '<p><a href="index.html#contact">Back to the contact page</a></p></body></html>';
    exit;
}

function textLength(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

// Only POST is accepted
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'This address only accepts messages sent from the contact form.');
}

// Reject posts that a browser says came from another website
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('//' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST)) {
    respond(403, false, 'Messages can only be sent from the iControlTech website.');
}

// Spam trap: people never see the "website" field, so anything in it came from a bot.
// Answer as if it worked, so the bot learns nothing.
if (trim((string) ($_POST['website'] ?? '')) !== '') {
    respond(200, true, 'Message sent. Thank you, we\'ll be in touch.');
}

// Read and check the fields. Line breaks are removed from the one-line fields,
// which is what stops anyone adding their own mail headers.
$name = trim(str_replace(["\r", "\n"], ' ', (string) ($_POST['name'] ?? '')));
$email = trim((string) ($_POST['email'] ?? ''));
$type = (string) ($_POST['type'] ?? '');
$message = trim(str_replace("\r\n", "\n", (string) ($_POST['message'] ?? '')));

$errors = [];
if ($name === '') {
    $errors['name'] = 'Enter your name.';
} elseif (textLength($name) > 100) {
    $errors['name'] = 'Shorten your name to 100 characters or fewer.';
}
if ($email === '') {
    $errors['email'] = 'Enter your email address so we can reply.';
} elseif (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Enter an email address like name@company.com.';
}
if (!in_array($type, CATEGORIES, true)) {
    $errors['type'] = 'Choose Inquiry or Support.';
}
if ($message === '') {
    $errors['message'] = 'Write your message.';
} elseif (textLength($message) < 10) {
    $errors['message'] = 'Add a little more detail: at least 10 characters.';
} elseif (textLength($message) > 5000) {
    $errors['message'] = 'Shorten your message to 5,000 characters or fewer.';
}
if ($errors) {
    respond(422, false, 'Please fix the highlighted fields.', $errors);
}

// One message per connection per minute
$stamp = rtrim(sys_get_temp_dir(), '/\\') . DIRECTORY_SEPARATOR . 'icti-contact-' . sha1($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (is_file($stamp) && time() - filemtime($stamp) < SECONDS_BETWEEN_MESSAGES) {
    respond(429, false, 'You\'ve just sent a message. Please wait a minute before sending another.');
}

// Mail settings: the ICTI_MAIL_CONFIG environment variable, or a file one folder
// above the web root. Both keep them out of reach of a browser.
$configPath = getenv('ICTI_MAIL_CONFIG') ?: dirname(__DIR__) . DIRECTORY_SEPARATOR . 'icti-mail-config.php';
$config = [];
if (is_file($configPath)) {
    $loaded = include $configPath;
    if (is_array($loaded)) {
        $config = $loaded;
    }
}

$fromAddress = $config['from_address'] ?? RECIPIENT;
if (!empty($config['smtp_host'])) {
    // Only used by PHP on Windows; on Linux, PHP hands mail to the server's sendmail
    ini_set('SMTP', (string) $config['smtp_host']);
    ini_set('smtp_port', (string) ($config['smtp_port'] ?? 25));
    ini_set('sendmail_from', $fromAddress);
}

$subjectText = 'Website ' . strtolower($type) . ' from ' . $name;
$subject = function_exists('mb_encode_mimeheader') ? mb_encode_mimeheader($subjectText, 'UTF-8') : $subjectText;

$headers = implode("\r\n", [
    'From: iControlTech Website <' . $fromAddress . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$body = "Name: {$name}\nEmail: {$email}\nCategory: {$type}\n\n{$message}\n\n"
    . '-- ' . "\nSent from the contact form on " . ($_SERVER['HTTP_HOST'] ?? 'the website') . ' at ' . date('Y-m-d H:i T') . "\n";

if (!mail(RECIPIENT, $subject, $body, $headers)) {
    error_log('Contact form: mail() failed for a message from ' . $email);
    respond(502, false, 'Your message couldn\'t be sent. Please try again, or email ' . RECIPIENT . '.');
}

@touch($stamp);
respond(200, true, 'Message sent. Thank you, we\'ll be in touch.');
