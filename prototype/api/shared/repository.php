<?php
require_once "model.php";

class Repository {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function createUser(User $user): User {
        $stmt = $this->pdo->prepare(
            "INSERT INTO users (username, email, pwhash, role) VALUES (?, ?, ?, ?)",
        );

        $stmt->bindParam(1, $user->username);
        $stmt->bindParam(2, $user->email);
        $stmt->bindParam(3, $user->password);
        $stmt->bindParam(4, $user->role);

        $stmt->execute();
        $stmt->closeCursor();

        $user->id = $this->pdo->lastInsertId();

        return $user;
    }

    public function getUserByEmail(string $email): ?User {
        $stmt = $this->pdo->prepare("SELECT * FROM users WHERE email = ?");

        $stmt->bindParam(1, $email);

        $stmt->execute();

        $result = $stmt->fetch(PDO::FETCH_BOTH);

        if (!$result) {
            return null;
        }

        return new User(
            $result["id"],
            $result["username"],
            $result["email"],
            $result["pwhash"],
            $result["role"],
        );
    }

    public function checkUnique(string $username, string $email): array {
        $stmt = $this->pdo->prepare(
            "SELECT username, email FROM users WHERE username = ? OR email = ?",
        );

        $stmt->bindParam(1, $username);
        $stmt->bindParam(2, $email);

        $stmt->execute();

        $results = $stmt->fetchAll(PDO::FETCH_BOTH);

        $errors = [];

        foreach ($results as $row) {
            if ($row["username"] === $username) {
                $errors["username"] = "Username already exists.";
            }
            if ($row["email"] === $email) {
                $errors["email"] = "Email already exists.";
            }
        }

        return $errors;
    }
}
?>
