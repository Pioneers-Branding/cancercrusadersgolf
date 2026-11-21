<?php

// Define some constants
define( "RECIPIENT_NAME", "" );
define( "RECIPIENT_EMAIL", "ccic@curefoundationindia.com" );
define( "EMAIL_SUBJECT", "Website contact form" );

// Read the form values
$success = false;
$senderName = isset( $_POST['name'] ) ? preg_replace( "/[^\.\-\' a-zA-Z0-9]/", "", $_POST['name'] ) : "";
$senderEmail = isset( $_POST['email'] ) ? preg_replace( "/[^\.\-\_\@a-zA-Z0-9]/", "", $_POST['email'] ) : "";
$message = isset( $_POST['msg'] ) ? preg_replace( "/(From:|To:|BCC:|CC:|Subject:|Content-Type:)/", "", $_POST['msg'] ) : "";

// DPDP Act 2023: the visitor must give explicit consent before we process their data
$consentGiven = isset( $_POST['data_consent'] ) && $_POST['data_consent'] === 'yes';

// If all values exist and consent was given, send the email
if ( $consentGiven && $senderName && $senderEmail && EMAIL_SUBJECT && $message ) {
  $message .= "\n\n[Data processing consent: given via website form on " . date( 'Y-m-d H:i:s' ) . "]";
  $recipient = RECIPIENT_NAME . " <" . RECIPIENT_EMAIL . ">";
  $headers = "From: " . $senderName . " <" . $senderEmail . ">";
  $success = mail( $recipient, EMAIL_SUBJECT, $message, $headers );
}

// Return an appropriate response to the browser
if ( isset($_GET["ajax"]) ) {
  echo $success ? "success" : "error";
} else {
?>
<html>
  <head>
    <title>Thanks!</title>
  </head>
  <body>
  <?php if ( $success ) echo "<p>Thanks for sending your message! We'll get back to you shortly.</p>" ?>
  <?php if ( !$success ) echo "<p>There was a problem sending your message. Please try again.</p>" ?>
  <p>Click your browser's Back button to return to the page.</p>
  </body>
</html>
<?php
}
?>


