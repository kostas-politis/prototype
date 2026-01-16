<?php
class Request {
  private array $params;
  private array $query;
  private array $body;
  private array $files;

  public function __construct(
    array $params,
    array $query,
    array $body,
    array $files,
  ) {
    $this->params = $params;
    $this->query = $query;
    $this->body = $body;
    $this->files = $files;
  }

  public function param(?string $key = null) {
    if ($key === null) {
      return $this->params;
    }
    return $this->params[$key] ?? null;
  }

  public function query(?string $key = null) {
    if ($key === null) {
      return $this->query;
    }
    return $this->query[$key] ?? null;
  }

  public function body(?string $key = null) {
    if ($key === null) {
      return $this->body;
    }
    return $this->body[$key] ?? null;
  }

  public function file(?string $key = null) {
    if ($key === null) {
      return $this->files;
    }
    return $this->files[$key] ?? null;
  }
}
?>
