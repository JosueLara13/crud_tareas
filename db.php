<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "crud_tareas";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Error conexión BD: " . $conn->connect_error);
}
?>
