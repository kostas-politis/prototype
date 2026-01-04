<?php
require_once "config.php";

function dbConnect() {
    return new PDO(dbNameLocation, dbUser, dbPass, [
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES 'utf8'",
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
}
?>
