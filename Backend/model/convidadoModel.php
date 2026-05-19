<?php
include("../connection/cors.php");
include("../connection/conn.php");

$operacao = $_POST['operacao'] ?? null;
$dados = [];

if ($operacao == "create") {
    $nome = $_POST['NOMECONVIDADO'] ?? '';
    $email = $_POST['EMAILCONVIDADO'] ?? '';
    $senha = $_POST['SENHACONVIDADO'] ?? '';
    $foto = $_POST['FOTOCONVIDADO'] ?? '';

    if (
        empty($nome) ||
        empty($email) ||
        empty($senha) ||
        empty($foto)
    ) {

        $dados = array(
            "tipo" => "error",
            "mensagem" => "Existe(m) campo(s) obrigatório(s) a ser(em) preenchido(s)!"
        );
    } else {
        try {
            $sql = "INSERT INTO CONVIDADO (NOMECONVIDADO, EMAILCONVIDADO, SENHACONVIDADO, FOTOCONVIDADO) VALUES (?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$nome, $email, password_hash($senha, PASSWORD_DEFAULT), $foto]);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Registro salvo com sucesso!",
            );
        } catch (PDOException $e) {
            $dados = array(
                "tipo" => "error",
                "mensagem" => $e->getMessage(),
            );
        }
    }
}

if ($operacao == "read") {
    try {
        $sql = "SELECT * FROM CONVIDADO";
        $stmt = $conn->query($sql);
        $convidados = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $dados = array(
            "tipo" => "success",
            "convidados" => $convidados,
        );
    } catch (PDOException $e) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => $e->getMessage(),
        );
    }
}

if ($operacao == "update") {
    $id = $_POST['IDCONVIDADO'] ?? null;
    $nome = $_POST['NOMECONVIDADO'] ?? '';
    $email = $_POST['EMAILCONVIDADO'] ?? '';
    $senha = $_POST['SENHACONVIDADO'] ?? '';
    $foto = $_POST['FOTOCONVIDADO'] ?? '';

    if (!$id || empty($nome) || empty($email) || empty($foto)) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => "ID e campos obrigatórios devem ser preenchidos!"
        );
    } else {
        try {
            $sql = "UPDATE CONVIDADO SET NOMECONVIDADO = ?, EMAILCONVIDADO= ?, FOTOCONVIDADO = ?" . (!empty($senha) ? ", SENHACONVIDADO = ?" : "") . " WHERE IDCONVIDADO = ?";

            $stmt = $conn->prepare($sql);

            $params = [$nome, $email, $foto];
            if (!empty($senha)) {
                $params[] = password_hash($senha, PASSWORD_DEFAULT);
            }
            $params[] = $id;

            $stmt->execute($params);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Registro atualizado com sucesso!"
            );
        } catch (PDOException $e) {
            $dados = array(
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            );
        }
    }
}

if ($operacao == "delete") {
    $id = $_POST['IDCONVIDADO'] ?? null;

    if (!$id) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => "ID do convidado é obrigatório para exclusão!"
        );
    } else {
        try {
            $sql = "DELETE FROM CONVIDADO WHERE IDCONVIDADO = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$id]);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Registro deletado com sucesso!"
            );
        } catch (PDOException $e) {
            $dados = array(
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            );
        }
    }
}

echo json_encode($dados);
