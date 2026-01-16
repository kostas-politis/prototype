<?php
require_once "lib/AltoRouter.php";
require_once "shared/request.php";
require_once "shared/json.php";
require_once "shared/db.php";

if (!isset($_SESSION)) {
  session_start();
}

$router = new AltoRouter();
$router->setBasePath("/prototype/api");

$router->addRoutes([
  // Auth
  ["POST", "/auth/register", "AuthController#register"],
  ["POST", "/auth/login", "AuthController#login"],
  ["POST", "/auth/logout", "AuthController#logout"],
  ["GET", "/auth/status", "AuthController#checkAuth"],
  // Courses
  ["GET", "/courses", "CoursesController#getCourses"], // ?include=assignments
  ["POST", "/courses", "CoursesController#createCourse"],
  // Assignments
  [
    "POST",
    "/courses/[i:courseId]/assignments",
    "AssignmentsController#createAssignment",
  ],
  // Submissions
  [
    "GET",
    "/assignments/[i:assignmentId]/submissions",
    "SubmissionsController#getSubmissions",
  ],
  [
    "POST",
    "/assignments/[i:assignmentId]/submissions",
    "SubmissionsController#createSubmission",
  ],
  [
    "PATCH",
    "/submissions/[i:submissionId]/grade",
    "SubmissionsController#updateGrade",
  ],
  [
    "POST",
    "/submissions/[i:submissionId]/upload",
    "SubmissionsController#uploadSubmissionFile",
  ],
]);

$match = $router->match();
if (!$match) {
  sendResponse(404, "Endpoint not found.");
}

// Create Request object to pass to controller
$request = new Request($match["params"], $_GET, parseBody(), $_FILES);
processRequest($match["target"], $request);

function parseBody() {
  $contentType = $_SERVER["CONTENT_TYPE"] ?? "";

  if (str_contains($contentType, "application/json") !== true) {
    return $_POST;
  }

  $input = file_get_contents("php://input");
  $body = json_decode($input, true);
  if (json_last_error() !== JSON_ERROR_NONE) {
    sendResponse(400, "Invalid JSON Payload.");
  }

  return $body;
}

function processRequest($target, $request) {
  [$class, $method] = explode("#", $target);

  $controller = null;
  switch ($class) {
    case "AuthController":
      require_once "controller/auth.php";
      $repository = new UsersRepository(dbConnect());
      $controller = new AuthController($repository);
      break;
    case "CoursesController":
      require_once "controller/courses.php";
      $repository = new CoursesRepository(dbConnect());
      $controller = new CoursesController($repository);
      break;
    case "AssignmentsController":
      require_once "controller/assignments.php";
      $repository = new AssignmentsRepository(dbConnect());
      $controller = new AssignmentsController($repository);
      break;
    case "SubmissionsController":
      require_once "controller/submissions.php";
      $repository = new SubmissionsRepository(dbConnect());
      $controller = new SubmissionsController($repository);
      break;
    default:
      sendResponse(500, "Internal server error.");
  }

  if (!method_exists($controller, $method)) {
    sendResponse(500, "Internal server error.");
  }

  $controller->$method($request);
}
?>
