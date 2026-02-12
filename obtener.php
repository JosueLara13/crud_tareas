<?php
include("db.php");

$sql = "SELECT * FROM tareas ORDER BY id DESC";
$result = $conn->query($sql);

$tareas = [];

while ($row = $result->fetch_assoc()) {
    $tareas[] = $row;
}

echo json_encode($tareas);
?>
