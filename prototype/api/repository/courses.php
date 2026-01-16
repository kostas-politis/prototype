<?php
require_once "model/course.php";
require_once "model/assignment.php";

class CoursesRepository {
  private PDO $pdo;

  public function __construct(PDO $pdo) {
    $this->pdo = $pdo;
  }

  public function findAll(): array {
    $stmt = $this->pdo->prepare("SELECT * FROM courses");
    $stmt->execute();

    $results = $stmt->fetchAll(PDO::FETCH_BOTH);

    $courses = [];

    foreach ($results as $row) {
      $courses[] = new Course($row["id"], $row["title"]);
    }

    return $courses;
  }

  public function findAllWithAssignments(): array {
    $stmt = $this->pdo->prepare(
      "SELECT
        c.id AS course_id,
        c.title AS course_title,
        a.id AS assignment_id,
        a.title AS assignment_title,
        a.due_date AS assignment_due_date
      FROM courses c
      LEFT JOIN assignments a ON a.course_id = c.id
      ORDER BY c.id, a.id",
    );
    $stmt->execute();

    $results = $stmt->fetchAll(PDO::FETCH_BOTH);

    $courses = [];

    foreach ($results as $row) {
      $courseId = $row["course_id"];

      if (!isset($courses[$courseId])) {
        $courses[$courseId] = new CourseWithAssignments(
          $courseId,
          $row["course_title"],
          [],
        );
      }

      if ($row["assignment_id"] !== null) {
        $dueDate = new DateTime($row["assignment_due_date"]);
        $dueDate = $dueDate->format(DateTime::ATOM);

        $assignment = new Assignment(
          $row["assignment_id"],
          $courseId,
          $row["assignment_title"],
          $dueDate,
        );

        $courses[$courseId]->assignments[] = $assignment;
      }
    }

    return array_values($courses);
  }

  public function insertOne(Course $course): Course {
    $stmt = $this->pdo->prepare("INSERT INTO courses (title) VALUES (?)");

    $stmt->bindParam(1, $course->title);

    $stmt->execute();
    $stmt->closeCursor();

    $course->id = $this->pdo->lastInsertId();

    return $course;
  }
}
?>
