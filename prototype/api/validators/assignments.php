<?php
class AssignmentsValidator {
  public static function validateCreateBody(array $input): array {
    $errors = [];

    // Validate title
    if (!isset($input["title"]) || empty(trim($input["title"]))) {
      $errors["title"] = "Title is required.";
    }

    // Validate dueDate
    if (!isset($input["dueDate"]) || empty(trim($input["dueDate"]))) {
      $errors["dueDate"] = "dueDate is required.";
    } else {
      if (
        !DateTime::createFromFormat(DateTimeInterface::ATOM, $input["dueDate"])
      ) {
        $errors["dueDate"] = "dueDate must be a valid ISO 8601 date string.";
      }
    }

    return $errors;
  }
}
?>
