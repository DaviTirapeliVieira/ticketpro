<?php
include("../connection/cors.php");
require_once "../connection/conn.php";

$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, true);


try {
    $email = $input['email'] ?? '';
    $senha = $input['senha'] ?? '';

    if (empty($email) || empty($senha)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "Email e senha são obrigatórios."
        ];
    } else {
        $sql = "SELECT * FROM USUARIO WHERE EMAILUSUARIO = :EMAILUSUARIO";
        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':EMAILUSUARIO', $email);
        $stmt->execute();
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($usuario) {
            if (password_verify($senha, $usuario['SenhaUsuario'])) {
                echo json_encode([
                    "tipo" => "success",
                    "mensagem" => "Login realizado com sucesso.",
                    "usuario" => [
                        "id" => $usuario['IDUSUARIO'],
                        "nome" => $usuario['NomeUsuario'],
                        "email" => $usuario['EMAILUSUARIO']
                    ]
                ]);
            } else {
                $dados = [
                    "tipo" => "error",
                    "mensagem" => "Senha incorreta."
                ];
            }
        } else {
            $dados = [
                "tipo" => "error",
                "mensagem" => "Usuário não encontrado."
            ];
        }
    }
} catch (PDOException $e) {
    $dados = [
        "tipo" => "error",
        "mensagem" => "Erro no servidor: " . $e->getMessage()
    ];
}

header('Content-Type: application/json');
echo json_encode($dados);
