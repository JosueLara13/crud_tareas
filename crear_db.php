<?php
$host = "localhost";
$user = "root";
$pass = "";

$conn = new mysqli($host, $user, $pass);

if ($conn->connect_error) {
    die("Error conexión: " . $conn->connect_error);
}

$sqlDB = "CREATE DATABASE IF NOT EXISTS crud_tareas";
$conn->query($sqlDB);

$conn->select_db("crud_tareas");

$sqlTabla = "CREATE TABLE IF NOT EXISTS tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

$conn->query($sqlTabla);

echo "✅ Base de datos y tabla listas <br>";
echo "<a href='index.php'>Ir al CRUD</a>";

$conn->close();
?>
