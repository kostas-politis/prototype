<?php
class User {
    public string $username;
    public string $email;
    public string $password;
    public string $role;
    public ?int $id;

    public function __construct(
        ?int $id,
        string $username,
        string $email,
        string $password,
        string $role,
    ) {
        $this->id = $id;
        $this->username = $username;
        $this->email = $email;
        $this->password = $password;
        $this->role = $role;
    }
}
?>
