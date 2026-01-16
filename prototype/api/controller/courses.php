<?php
require_once "repository/courses.php";
require_once "validators/courses.php";
require_once "shared/auth.php";

class CoursesController {
  private CoursesRepository $coursesRepo;

  public function __construct(CoursesRepository $coursesRepository) {
    $this->coursesRepo = $coursesRepository;
  }

  public function getCourses(Request $request) {
    if ($request->query("include") == "assignments") {
      $courses = $this->coursesRepo->findAllWithAssignments();
    } else {
      $courses = $this->coursesRepo->findAll();
    }

    // Send successful course retrieval response
    sendResponse(200, "Courses retrieved successfully.", $courses);
  }

  public function createCourse(Request $request) {
    // Check auth status
    if (!Auth::isProfessor()) {
      sendResponse(401, "Unauthorized.");
    }

    // Validate request body
    $errors = CoursesValidator::validateCreateBody($request->body());
    if (!empty($errors)) {
      sendResponse(400, "Invalid request body.", $errors);
    }

    // Create course object
    $course = new Course(null, $request->body("title"));

    // Store course in database
    $course = $this->coursesRepo->insertOne($course);

    // Send successful course creation response
    sendResponse(201, "Course created successfully.", [
      "id" => $course->id,
      "title" => $course->title,
    ]);
  }
}
?>
