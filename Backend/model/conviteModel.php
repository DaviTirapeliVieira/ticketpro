<?php
include("../connection/cors.php");
include("../connection/conn.php");

$operacao = $_POST['operacao'] ?? null;
$dados = [];

if ($operacao == "create") {
    $idEvento = $_POST['IDEvento'] ?? '';
    $idConvidado = $_POST['IDConvidado'] ?? '';
    $dataCompra = $_POST['DataCompra'] ?? '';

    if (empty($idEvento) || empty($idConvidado) || empty($dataCompra)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "Campos obrigatórios não preenchidos!"
        ];
    } else {
        try {
            $sql = "INSERT INTO convite (IDEvento, IDConvidado, DataCompra) VALUES (?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$idEvento, $idConvidado, $dataCompra]);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Convite cadastrado com sucesso!"
            ];
        } catch (PDOException $e) {
            $dados = [
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            ];
        }
    }
}

if ($operacao == "read") {
    try {
        $sql = "SELECT * FROM convite";
        $stmt = $conn->query($sql);
        $convites = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $dados = [
            "tipo" => "success",
            "convites" => $convites
        ];
    } catch (PDOException $e) {
        $dados = [
            "tipo" => "error",
            "mensagem" => $e->getMessage()
        ];
    }
}

if ($operacao == "update") {
    $idConvite = $_POST['IDConvite'] ?? '';
    $idEvento = $_POST['IDEvento'] ?? '';
    $idConvidado = $_POST['IDConvidado'] ?? '';
    $dataCompra = $_POST['DataCompra'] ?? '';

    if (empty($idConvite) || empty($idEvento) || empty($idConvidado) || empty($dataCompra)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "ID e campos obrigatórios devem ser preenchidos!"
        ];
    } else {
        try {
            $sql = "UPDATE convite SET IDEvento = ?, IDConvidado = ?, DataCompra = ? WHERE IDConvite = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$idEvento, $idConvidado, $dataCompra, $idConvite]);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Convite atualizado com sucesso!"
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
    $idConvite = $_POST['IDConvite'] ?? '';

    if (empty($idConvite)) {
        $dados = [
            "tipo" => "error",
            "mensagem" => "ID do convite é obrigatório para exclusão!"
        ];
    } else {
        try {
            $sql = "DELETE FROM convite WHERE IDConvite = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$idConvite]);

            $dados = [
                "tipo" => "success",
                "mensagem" => "Convite deletado com sucesso!"
            ];
        } catch (PDOException $e) {
            $dados = [
                "tipo" => "error",
                "mensagem" => $e->getMessage()
            ];
        }
    }
}

echo json_encode($dados);
