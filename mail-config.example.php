<?php
/*
 * Mail settings for Email.php. This file is only a template.
 *
 * Copy it to icti-mail-config.php in the folder ABOVE the web root (so no browser
 * can fetch it), or put it anywhere and point the ICTI_MAIL_CONFIG environment
 * variable at it. Then set data-form="on" on .contact-area in Index.html.
 */
return [
    // The company address the messages are sent from. Use one the server is allowed to send as.
    'from_address' => 'support@icontroltech.com',

    // Windows servers only: the SMTP relay PHP should use. Leave empty on Linux,
    // where PHP hands mail to the server's own sendmail.
    'smtp_host' => '',
    'smtp_port' => 25,
];
