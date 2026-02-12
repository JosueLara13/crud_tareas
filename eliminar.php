<?php
include("db.php");

$id = $_POST["id"];

$stmt = $conn->prepare("DELETE FROM tareas WHERE id=?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo "ok";
} else {
    echo "error: " . $conn->error;
}

$stmt->close();
$conn->close();
?>
