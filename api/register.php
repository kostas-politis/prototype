<?php
require_once "shared/config.php";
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

// STEP 2: Hash user password
$hashedPassword = password_hash($_POST["password"], PASSWORD_DEFAULT);

// STEP 3: Create user object
$user = new User(
    null,
    $_POST["username"],
    $_POST["email"],
    $hashedPassword,
    $_POST["role"],
);

try {
    // STEP 4: Connect to database
    $pdo = dbConnect();
    $repository = new Repository($pdo);

    // STEP 5: Check for existing user with the same username or email
    $errors = $repository->checkUnique($user->username, $user->email);
    if (!empty($errors)) {
        sendResponse(409, "Username or email already exist.", $errors);
    }

    // STEP 6: Store user in database
    $user = $repository->createUser($user);

    // STEP 7: Populate session variables (auto login)
    $_SESSION["user_id"] = $user->id;
    $_SESSION["role"] = $user->role;
    $_SESSION["username"] = $user->username;

    // STEP 8: Send successful registration response
    sendResponse(201, "Registration successful.");
} catch (Exception $e) {
    sendResponse(500, "Internal server error.");
}

function validateInput($input) {
    $errors = [];

    // Validate username
    if (strlen($input["username"]) < 8) {
        $errors["username"] = "Username must be at least 8 characters long.";
    }
    // Validate email
    if (!filter_var($input["email"], FILTER_VALIDATE_EMAIL)) {
        $errors["email"] = "Email must be in valid email format.";
    }
    // Validate password
    if (strlen($input["password"]) < 8) {
        $errors["password"] = "Password must be at least 8 characters long.";
    }
    // Validate role available
    if ($input["role"] !== "student" && $input["role"] !== "professor") {
        $errors["role"] = "Role must be either 'student' or 'professor'.";
    }
    // Validate registration code available
    if (empty($input["registrationCode"])) {
        $errors["registrationCode"] = "Registration code is required.";
    } else {
        //  Validate registration code for student
        if (
            $input["role"] === "student" &&
            $input["registrationCode"] !== studentRegistrationCode
        ) {
            $errors["registrationCode"] =
                "Registration code must be valid for student.";
        }
        // Validate registration code for professor
        if (
            $input["role"] === "professor" &&
            $input["registrationCode"] !== professorRegistrationCode
        ) {
            $errors["registrationCode"] =
                "Registration code must be valid for prefessor.";
        }
    }

    return $errors;
}
?>
