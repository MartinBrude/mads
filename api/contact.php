<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Datos inválidos.']);
    exit;
}

$clean = static function (string $key) use ($data): string {
    $val = trim((string) ($data[$key] ?? ''));
    return preg_replace('/[\r\n]+/', ' ', $val) ?? '';
};

$nombre = $clean('nombre');
$especialidad = $clean('especialidad');
$ciudad = $clean('ciudad');
$contacto = $clean('contacto');

if ($nombre === '' || $especialidad === '' || $ciudad === '' || $contacto === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Por favor completá todos los campos.']);
    exit;
}

$to = 'martin.brude@gmail.com';
$from = 'hola@mads.ar';
$subject = "[Mads] Nueva consulta de {$nombre} ({$especialidad})";
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

$body = "Nueva consulta desde mads.ar\n"
    . "----------------------------------------\n"
    . "Nombre:       {$nombre}\n"
    . "Especialidad: {$especialidad}\n"
    . "Ciudad/Zona:  {$ciudad}\n"
    . "Contacto:     {$contacto}\n"
    . "----------------------------------------\n"
    . "Fecha (UTC):  " . gmdate('Y-m-d H:i:s') . "\n";

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: =?UTF-8?B?' . base64_encode('Mads Web') . "?= <{$from}>",
    filter_var($contacto, FILTER_VALIDATE_EMAIL) ? "Reply-To: {$contacto}" : "Reply-To: {$from}",
    'X-Mailer: PHP/' . phpversion(),
]) . "\r\n";

$sent = @mail($to, $encodedSubject, $body, $headers, '-f ' . $from);
if (!$sent) {
    $sent = @mail($to, $encodedSubject, $body, $headers);
}

if (!$sent) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'No pudimos enviar el correo en este momento.']);
    exit;
}

echo json_encode(['ok' => true]);
