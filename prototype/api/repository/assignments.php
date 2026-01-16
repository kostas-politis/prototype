<?php
require_once "model/assignment.php";

class AssignmentsRepository {
  private PDO $pdo;

  public function __construct(PDO $pdo) {
    $this->pdo = $pdo;
  }

  public function insertOne(Assignment $assignment): Assignment {
    $stmt = $this->pdo->prepare(
      "INSERT INTO assignments (course_id, title, due_date) VALUES (?, ?, ?)",
    );

    $dueDate = new DateTime($assignment->dueDate);
    $dueDate = $dueDate->format("Y-m-d H:i:s");

    $stmt->bindParam(1, $assignment->courseId);
    $stmt->bindParam(2, $assignment->title);
    $stmt->bindParam(3, $dueDate);

    $stmt->execute();
    $stmt->closeCursor();

    $assignment->id = $this->pdo->lastInsertId();

    return $assignment;
  }
}
?>
