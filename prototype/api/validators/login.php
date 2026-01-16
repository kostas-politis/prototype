<?php
class LoginValidator {
  public static function validateBody(array $input): array {
    $errors = [];

    // Validate email
    if (
      !isset($input["email"]) ||
      !filter_var($input["email"], FILTER_VALIDATE_EMAIL)
    ) {
      $errors["email"] = "Email must be in valid email format.";
    }

    // Validate password
    if (!isset($input["password"]) || strlen($input["password"]) < 8) {
      $errors["password"] = "Password must be at least 8 characters long.";
    }

    return $errors;
  }
}
?>
