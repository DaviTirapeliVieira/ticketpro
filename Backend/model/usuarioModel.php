<?php
include("../connection/cors.php");
include("../connection/conn.php");

$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, true);

$operacao = $input['operacao'] ?? null;
$dados = [];

if ($operacao == "create") {
    $nome = $input['NOMEUSUARIO'] ?? '';
    $email = strtolower(trim($input['EMAILUSUARIO'] ?? ''));
    $senha = $input['SENHAUSUARIO'] ?? '';
    $tipo = $input['TIPOUSUARIO'] ?? '';

    if (empty($nome) || empty($email) || empty($senha) || empty($tipo)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "Existe(m) campo(s) obrigatório(s) a ser(em) preenchido(s)!"
        ];
    } else {
        try {
            $sql = "INSERT INTO USUARIO (NOMEUSUARIO, EMAILUSUARIO, SENHAUSUARIO, TIPOUSUARIO) 
                    VALUES (?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$nome, $email, password_hash($senha, PASSWORD_DEFAULT), $tipo]);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Registro salvo com sucesso!"
            ];
        } catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                $dados = [
                    "tipo" => "error",
                    "mensagem" => "O e-mail informado já está cadastrado!"
                ];
            } else {
                $dados = [
                    "tipo" => "error",
                    "mensagem" => "Erro no servidor: " . $e->getMessage()
                ];
            }
        }
    }
}


if ($operacao == "read") {
    try {
        $sql = "SELECT * FROM USUARIO";
        $stmt = $conn->query($sql);
        $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $dados = [
            "tipo" => "success",
            "usuario" => $usuarios
        ];
    } catch (PDOException $e) {
        $dados = [
            "tipo" => "error",
            "mensagem" => $e->getMessage()
        ];
    }
}

if ($operacao == "update") {
    $id = $input['IDUSUARIO'] ?? null;
    $nome = $input['NOMEUSUARIO'] ?? '';
    $email = $input['EMAILUSUARIO'] ?? '';
    $senha = $input['SENHAUSUARIO'] ?? '';
    $tipo = $input['TIPOUSUARIO'] ?? '';

    if (!$id || empty($nome) || empty($email) || empty($tipo)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "ID e campos obrigatórios devem ser preenchidos!"
        ];
    } else {
        try {
            $sql = "UPDATE USUARIO SET NOMEUSUARIO = ?, EMAILUSUARIO = ?, TIPOUSUARIO = ?"
                . (!empty($senha) ? ", SENHAUSUARIO = ?" : "")
                . " WHERE IDUSUARIO = ?";
            $stmt = $conn->prepare($sql);

            $params = [$nome, $email, $tipo];
            if (!empty($senha)) $params[] = password_hash($senha, PASSWORD_DEFAULT);
            $params[] = $id;

            $stmt->execute($params);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Registro atualizado com sucesso!"
            ];
        } catch (PDOException $e) {
            $dados = [
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            ];
        }
    }
}

if ($operacao == "delete") {
    $id = $input['IDUSUARIO'] ?? null;

    if (!$id) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "ID do usuário é obrigatório para exclusão!"
        ];
    } else {
        try {
            $sql = "DELETE FROM USUARIO WHERE IDUSUARIO = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$id]);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Registro deletado com sucesso!"
            ];
        } catch (PDOException $e) {
            $dados = [
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            ];
        }
    }
}

header('Content-Type: application/json');
echo json_encode($dados);
