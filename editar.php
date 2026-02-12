<?php
include("db.php");

$id = $_POST["id"];
$titulo = $_POST["titulo"];
$descripcion = $_POST["descripcion"];

$stmt = $conn->prepare("UPDATE tareas SET titulo=?, descripcion=? WHERE id=?");
$stmt->bind_param("ssi", $titulo, $descripcion, $id);

if ($stmt->execute()) {
    echo "ok";
} else {
    echo "error: " . $conn->error;
}

$stmt->close();
$conn->close();
?>
