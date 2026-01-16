<?php
class CoursesValidator {
  public static function validateCreateBody($input) {
    $errors = [];

    // Validate title
    if (!isset($input["title"]) || empty(trim($input["title"]))) {
      $errors["title"] = "Title is required.";
    }

    return $errors;
  }
}
?>
