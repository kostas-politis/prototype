<?php
class Assignment {
  public ?int $id;
  public int $courseId;
  public string $title;
  public string $dueDate;

  public function __construct(
    ?int $id,
    int $courseId,
    string $title,
    string $dueDate,
  ) {
    $this->id = $id;
    $this->courseId = $courseId;
    $this->title = $title;
    $this->dueDate = $dueDate;
  }
}
?>
