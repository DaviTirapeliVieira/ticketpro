<?php

$hostNome = "localhost";
$dbName   = "temp_eventos";
$userName = "root";
$password = "";

try {
   $conn = new PDO("mysql:host=$hostNome;dbname=$dbName;charset=utf8", $userName, $password);
   $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
   echo json_encode(["tipo" => "error", "mensagem" => $e->getMessage()]);
   exit;
}
