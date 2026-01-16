<?php
require_once "model/assignment.php";

class Course {
  public ?int $id;
  public string $title;

  public function __construct(?int $id, string $title) {
    $this->id = $id;
    $this->title = $title;
  }
}

class CourseWithAssignments {
  public ?int $id;
  public string $title;
  public array $assignments;

  public function __construct(
    ?int $id,
    string $title,
    array $assignments = [],
  ) {
    $this->id = $id;
    $this->title = $title;
    $this->assignments = $assignments;
  }
}
?>
