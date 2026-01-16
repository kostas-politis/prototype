<?php
require_once "repository/submissions.php";
require_once "validators/submissions.php";
require_once "shared/auth.php";

class SubmissionsController {
  private SubmissionsRepository $submissionsRepo;

  public function __construct(SubmissionsRepository $submissionsRepository) {
    $this->submissionsRepo = $submissionsRepository;
  }

  public function getSubmissions(Request $request) {
    // Get all submissions from database
    $submissions = $this->submissionsRepo->findAllByAssignmentId(
      $request->param("assignmentId"),
      Auth::isStudent() ? $_SESSION["user_id"] : null,
    );

    // Send successful response
    sendResponse(200, "Submissions retrieved successfully.", $submissions);
  }

  public function createSubmission(Request $request) {
    // Check auth status
    if (!Auth::isStudent()) {
      sendResponse(401, "Unauthorized.");
    }

    // Store submission in database
    $submissionId = $this->submissionsRepo->insertOne(
      $request->param("assignmentId"),
      $_SESSION["user_id"],
    );

    // Get created submission from database
    $submission = $this->submissionsRepo->findOneById(
      $submissionId,
      Auth::isStudent() ? $_SESSION["user_id"] : null,
    );

    // Send successful submission creation response
    sendResponse(201, "Submission created successfully.", $submission);
  }

  public function updateGrade(Request $request) {
    // Check auth status
    if (!Auth::isProfessor()) {
      sendResponse(401, "Unauthorized.");
    }

    // Validate request body
    $errors = SubmissionsValidator::validateUpdateGradeBody($request->body());
    if (!empty($errors)) {
      sendResponse(400, "Invalid request body.", $errors);
    }

    // Update submission grade in database
    $this->submissionsRepo->updateGrade(
      $request->param("submissionId"),
      $request->body("grade"),
    );

    // Send successful grade update response
    sendResponse(200, "Submission grade updated successfully.");
  }

  public function uploadSubmissionFile(Request $request) {
    // Check auth status
    if (!Auth::isStudent()) {
      sendResponse(401, "Unauthorized.");
    }

    // Get submission from db
    $submissionId = $request->param("submissionId");
    $submission = $this->submissionsRepo->findOneById(
      $submissionId,
      Auth::isStudent() ? $_SESSION["user_id"] : null,
    );

    // Restrict upload access to submission owner only
    if (!$submission || $submission->studentId !== $_SESSION["user_id"]) {
      return sendResponse(403, "Forbidden.");
    }

    // Set dir to store files
    $dir =
      $_SERVER["DOCUMENT_ROOT"] .
      "/prototype/bucket/submissions/" .
      $submissionId .
      "/";

    // Create dir if not exists
    if (!is_dir($dir)) {
      mkdir($dir, 0755, true);
    }

    // Move uploaded file to target dir
    if (
      !move_uploaded_file(
        $request->file("file")["tmp_name"],
        $dir . "submission.zip",
      )
    ) {
      sendResponse(500, "Internal server error.");
    }

    // Update submission file path in database
    $this->submissionsRepo->updateFilePath(
      $submissionId,
      "bucket/submissions/" . $submissionId . "/submission.zip",
    );

    $submission->filePath =
      "bucket/submissions/" . $submissionId . "/submission.zip";

    sendResponse(200, "Submission file uploaded successfully.", $submission);
  }
}
?>
