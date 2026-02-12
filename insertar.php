<?php
include("db.php");

$titulo = $_POST["titulo"];
$descripcion = $_POST["descripcion"];

$stmt = $conn->prepare("INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)");
$stmt->bind_param("ss", $titulo, $descripcion);

if ($stmt->execute()) {
    echo "ok";
} else {
    echo "error: " . $conn->error;
}

$stmt->close();
$conn->close();
?>
