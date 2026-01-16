<?php
class Auth {
  public static function isProfessor() {
    return isset($_SESSION["role"]) && $_SESSION["role"] === "professor";
  }

  public static function isStudent() {
    return isset($_SESSION["role"]) && $_SESSION["role"] === "student";
  }

  public static function isAuthenticated() {
    return isset($_SESSION["user_id"]);
  }
}
?>
