<?php
require_once "model/submission.php";

class SubmissionsRepository {
  private PDO $pdo;

  public function __construct(PDO $pdo) {
    $this->pdo = $pdo;
  }

  public function findOneById(int $id, ?string $studentId): ?Submission {
    if ($studentId == null) {
      $stmt = $this->pdo->prepare(
        "SELECT s.*, u.username AS student_name
        FROM submissions as s
        JOIN users as u ON s.student_id = u.id
        WHERE s.id = ?",
      );
    } else {
      $stmt = $this->pdo->prepare(
        "SELECT s.*, u.username AS student_name
        FROM submissions as s
        JOIN users as u ON s.student_id = u.id
        WHERE s.id = ? AND s.student_id = ?",
      );
      $stmt->bindParam(2, $studentId);
    }

    $stmt->bindParam(1, $id);
    $stmt->execute();

    $row = $stmt->fetch(PDO::FETCH_BOTH);

    $stmt->closeCursor();

    if ($row === false) {
      return null;
    }

    return new Submission(
      $row["id"],
      $row["assignment_id"],
      $row["student_id"],
      $row["file_path"],
      $row["grade"],
      (new DateTime($row["submitted_at"]))->format(DateTime::ATOM),
      $row["student_name"],
    );
  }

  public function findAllByAssignmentId(int $id, ?string $studentId): array {
    if ($studentId == null) {
      $stmt = $this->pdo->prepare(
        "SELECT s.*, u.username AS student_name
        FROM submissions as s
        JOIN users as u ON s.student_id = u.id
        WHERE s.assignment_id = ?",
      );
    } else {
      $stmt = $this->pdo->prepare(
        "SELECT s.*, u.username AS student_name
        FROM submissions as s
        JOIN users as u ON s.student_id = u.id
        WHERE s.assignment_id = ? AND s.student_id = ?",
      );
      $stmt->bindParam(2, $studentId);
    }

    $stmt->bindParam(1, $id);
    $stmt->execute();

    $results = $stmt->fetchAll(PDO::FETCH_BOTH);

    $stmt->closeCursor();

    $submissions = [];

    foreach ($results as $row) {
      $submissions[] = new Submission(
        $row["id"],
        $row["assignment_id"],
        $row["student_id"],
        $row["file_path"],
        $row["grade"],
        (new DateTime($row["submitted_at"]))->format(DateTime::ATOM),
        $row["student_name"],
      );
    }

    return $submissions;
  }

  public function insertOne(int $assignmentId, int $studentId) {
    $stmt = $this->pdo->prepare(
      "INSERT INTO submissions (assignment_id, student_id) VALUES (?, ?)",
    );

    $stmt->bindParam(1, $assignmentId);
    $stmt->bindParam(2, $studentId);

    $stmt->execute();
    $stmt->closeCursor();

    return $this->pdo->lastInsertId();
  }

  public function updateGrade(int $id, int $grade) {
    $stmt = $this->pdo->prepare(
      "UPDATE submissions SET grade = ? WHERE id = ?",
    );

    $stmt->bindParam(1, $grade);
    $stmt->bindParam(2, $id);

    $stmt->execute();
    $stmt->closeCursor();
  }

  public function updateFilePath(int $id, string $filePath) {
    $stmt = $this->pdo->prepare(
      "UPDATE submissions SET file_path = ? WHERE id = ?",
    );

    $stmt->bindParam(1, $filePath);
    $stmt->bindParam(2, $id);

    $stmt->execute();
    $stmt->closeCursor();
  }
}
?>
