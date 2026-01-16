<?php
require_once "repository/users.php";
require_once "validators/register.php";
require_once "validators/login.php";

class AuthController {
  private UsersRepository $userRepo;

  public function __construct(UsersRepository $userRepository) {
    $this->userRepo = $userRepository;
  }

  public function register(Request $request) {
    // Validate request body
    $errors = RegisterValidator::validateBody($request->body());
    if (!empty($errors)) {
      sendResponse(400, "Invalid request body.", $errors);
    }

    // Hash user password
    $hashedPassword = password_hash(
      $request->body("password"),
      PASSWORD_DEFAULT,
    );

    // Create user object
    $user = new User(
      null,
      $request->body("username"),
      $request->body("email"),
      $hashedPassword,
      $request->body("role"),
    );

    // Check for existing user with the same username or email
    $errors = $this->userRepo->checkUnique($user->username, $user->email);
    if (!empty($errors)) {
      sendResponse(409, "Username or email already exist.", $errors);
    }

    // Store user in database
    $user = $this->userRepo->insertOne($user);

    // Populate session variables (auto login)
    $_SESSION["user_id"] = $user->id;
    $_SESSION["role"] = $user->role;
    $_SESSION["username"] = $user->username;

    // Send successful registration response
    sendResponse(201, "Registration successful.");
  }

  public function login(Request $request) {
    // Validate request body
    $errors = LoginValidator::validateBody($request->body());
    if (!empty($errors)) {
      sendResponse(400, "Invalid request body.", $errors);
    }

    // Check if user exists
    $user = $this->userRepo->getByEmail($request->body("email"));
    if (!$user) {
      // It's a standard security practice not to reveal whether the user exists
      sendResponse(401, "Email and password do not match.");
    }

    // Verify passwords match
    if (!password_verify($request->body("password"), $user->password)) {
      sendResponse(401, "Email and password do not match.");
    }

    // Populate session variables
    $_SESSION["user_id"] = $user->id;
    $_SESSION["role"] = $user->role;
    $_SESSION["username"] = $user->username;

    // Send successful login response
    sendResponse(200, "Login successful.");
  }

  public function logout() {
    // Clear session variables
    $_SESSION = [];

    // Send successful logout response
    sendResponse(200, "Logout successful.");
  }

  public function checkAuth() {
    // Check auth status
    if (!isset($_SESSION["user_id"])) {
      sendResponse(200, "User not authenticated.");
    } else {
      sendResponse(200, "User authenticated.", [
        "userId" => $_SESSION["user_id"],
        "role" => $_SESSION["role"],
        "username" => $_SESSION["username"],
      ]);
    }
  }
}
?>
