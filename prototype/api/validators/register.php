<?php
class RegisterValidator {
  public static function validateBody(array $input): array {
    $errors = [];

    // Validate username
    if (!isset($input["username"]) || strlen($input["username"]) < 8) {
      $errors["username"] = "Username must be at least 8 characters long.";
    }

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

    // Validate role available
    if (
      !isset($input["role"]) ||
      ($input["role"] !== "student" && $input["role"] !== "professor")
    ) {
      $errors["role"] = "Role must be either 'student' or 'professor'.";
    }

    // Validate registration code available
    if (
      !isset($input["registrationCode"]) ||
      empty($input["registrationCode"])
    ) {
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
          "Registration code must be valid for professor.";
      }
    }

    return $errors;
  }
}
?>
