<?php
require_once "shared/response.php";

// STEP 1: Immediately reject non supported method requests
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    sendResponse(405, "Method not allowed.");
}

// STEP 2: Start session management
if (!isset($_SESSION)) {
    session_start();
}

// STEP 3: Clear session variables
$_SESSION = [];

// STEP 4: Send successful logout response
sendResponse(200, "Logout successful.");
?>
