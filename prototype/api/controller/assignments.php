<?php
require_once "repository/assignments.php";
require_once "validators/assignments.php";
require_once "shared/auth.php";

class AssignmentsController {
  private AssignmentsRepository $assignmentsRepo;

  public function __construct(AssignmentsRepository $assignmentsRepository) {
    $this->assignmentsRepo = $assignmentsRepository;
  }

  public function createAssignment(Request $request) {
    // Check auth status
    if (!Auth::isProfessor()) {
      sendResponse(401, "Unauthorized.");
    }

    // Validate request body
    $errors = AssignmentsValidator::validateCreateBody($request->body());
    if (!empty($errors)) {
      sendResponse(400, "Invalid request body.", $errors);
    }

    // Create assignment object
    $assignment = new Assignment(
      null,
      $request->param("courseId"),
      $request->body("title"),
      $request->body("dueDate"),
    );

    // Store assignment in database
    $assignment = $this->assignmentsRepo->insertOne($assignment);

    // Send successful assignment creation response
    sendResponse(201, "Assignment created successfully.", $assignment);
  }
}
?>
