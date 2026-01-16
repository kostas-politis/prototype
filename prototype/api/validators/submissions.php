<?php
class SubmissionsValidator {
  public static function validateGetQuery(array $query): array {
    $errors = [];

    if (!isset($query["assignmentId"]) || empty($query["assignmentId"])) {
      $errors["assignmentId"] = "assignmentId is required.";
    } else {
      $assignmentId = filter_var($query["assignmentId"], FILTER_VALIDATE_INT);
      if (!$assignmentId || $assignmentId <= 0) {
        $errors["assignmentId"] = "assignmentId must be a positive integer.";
      }
    }

    return $errors;
  }

  public static function validateUpdateGradeBody(array $input): array {
    $errors = [];

    if (!isset($input["grade"]) || !is_int($input["grade"])) {
      $errors["grade"] = "Grade must be an integer.";
    }

    return $errors;
  }
}
?>
