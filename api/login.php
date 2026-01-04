<?php
require_once "shared/model.php";
require_once "shared/db.php";
require_once "shared/repository.php";
require_once "shared/response.php";

// STEP 1: Immediately reject non supported method requests
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    sendResponse(405, "Method not allowed.");
}

// STEP 2: Start session management
if (!isset($_SESSION)) {
    session_start();
}

// STEP 3: Validate request input
$errors = validateInput($_POST);
if (!empty($errors)) {
    sendResponse(400, "Invalid input.", $errors);
}

try {
    // STEP 4: Connect to database
    $pdo = dbConnect();
    $repository = new Repository($pdo);

    // STEP 5: Check if user exists
    $user = $repository->getUserByEmail($_POST["email"]);
    if (!$user) {
        // It's a standard security practice not to reveal whether the user exists
        sendResponse(401, "Email and password do not match.");
    }

    // STEP 6: Verify passwords match
    if (!password_verify($_POST["password"], $user->password)) {
        sendResponse(401, "Email and password do not match.");
    }

    // STEP 7: Populate session variables
    $_SESSION["user_id"] = $user->id;
    $_SESSION["role"] = $user->role;
    $_SESSION["username"] = $user->username;

    // STEP 8: Send successful login response
    sendResponse(200, "Login successful.");
} catch (Exception $e) {
    sendResponse(500, "Internal server error.");
}

function validateInput($input) {
    $errors = [];

    // Validate email
    if (!filter_var($input["email"], FILTER_VALIDATE_EMAIL)) {
        $errors["email"] = "Email must be in valid email format.";
    }
    // Validate password
    if (strlen($input["password"]) < 8) {
        $errors["password"] = "Password must be at least 8 characters long.";
    }

    return $errors;
}
?>
