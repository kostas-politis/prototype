<?php
require_once "shared/response.php";

// STEP 1: Immediately reject non supported method requests
if ($_SERVER["REQUEST_METHOD"] != "GET") {
    sendResponse(405, "Method not allowed.");
}

// STEP 2: Start session management
if (!isset($_SESSION)) {
    session_start();
}

// STEP 3: Check authentication status
if (!isset($_SESSION["user_id"])) {
    sendResponse(200, "User not authenticated.");
} else {
    sendResponse(200, "User authenticated.", [
        "user_id" => $_SESSION["user_id"],
        "role" => $_SESSION["role"],
        "username" => $_SESSION["username"],
    ]);
}
?>
