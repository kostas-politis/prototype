<?php
class Submission {
  public int $id;
  public int $assignmentId;
  public int $studentId;
  public ?string $filePath;
  public ?float $grade;
  public string $submittedAt;
  public string $studentName;

  public function __construct(
    int $id,
    int $assignmentId,
    int $studentId,
    ?string $filePath,
    ?float $grade,
    string $submittedAt,
    string $studentName,
  ) {
    $this->id = $id;
    $this->assignmentId = $assignmentId;
    $this->studentId = $studentId;
    $this->filePath = $filePath;
    $this->grade = $grade;
    $this->submittedAt = $submittedAt;
    $this->studentName = $studentName;
  }
}
?>
