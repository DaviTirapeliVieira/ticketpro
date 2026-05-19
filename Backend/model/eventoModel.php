<?php
include("../connection/cors.php");
include("../connection/conn.php");

$operacao = $_POST['operacao'] ?? null;
$dados = [];

if ($operacao == "create") {
    $dataEvento = $_POST['DataEvento'] ?? '';
    $nomeEvento = $_POST['NomeEvento'] ?? '';
    $vendaDTEvento = $_POST['VendaDTEvento'] ?? '';
    $qtdConviteEvento = $_POST['QTDConviteEvento'] ?? '';
    $idUsuario = $_POST['IDUsuario'] ?? '';
    $valorConvite = $_POST['ValorConvite'] ?? '';
    $localEvento = $_POST['LocalEvento'] ?? '';

    if (empty($dataEvento) || empty($nomeEvento) || empty($vendaDTEvento) || empty($qtdConviteEvento) || empty($idUsuario) || empty($valorConvite) || empty($localEvento)) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => "Todos os campos obrigatórios devem ser preenchidos!"
        );
    } else {
        try {
            $sql = "INSERT INTO evento (DataEvento, NomeEvento, VendaDTEvento, QTDConviteEvento, IDUsuario, ValorConvite, LocalEvento) VALUES (?, ?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$dataEvento, $nomeEvento, $vendaDTEvento, $qtdConviteEvento, $idUsuario, $valorConvite, $localEvento]);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Evento cadastrado com sucesso!",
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
        $sql = "SELECT * FROM evento";
        $stmt = $conn->query($sql);
        $eventos = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $dados = array(
            "tipo" => "success",
            "eventos" => $eventos,
        );
    } catch (PDOException $e) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => $e->getMessage(),
        );
    }
}

if ($operacao == "update") {
    $idEvento = $_POST['IDEvento'] ?? null;
    $dataEvento = $_POST['DataEvento'] ?? '';
    $nomeEvento = $_POST['NomeEvento'] ?? '';
    $vendaDTEvento = $_POST['VendaDTEvento'] ?? '';
    $qtdConviteEvento = $_POST['QTDConviteEvento'] ?? '';
    $idUsuario = $_POST['IDUsuario'] ?? '';
    $valorConvite = $_POST['ValorConvite'] ?? '';
    $localEvento = $_POST['LocalEvento'] ?? '';

    if (!$idEvento || empty($dataEvento) || empty($nomeEvento) || empty($vendaDTEvento) || empty($qtdConviteEvento) || empty($idUsuario) || empty($valorConvite) || empty($localEvento)) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => "ID do Evento e todos os campos obrigatórios devem ser preenchidos!"
        );
    } else {
        try {
            $sql = "UPDATE evento SET DataEvento = ?, NomeEvento = ?, VendaDTEvento = ?, QTDConviteEvento = ?, IDUsuario = ?, ValorConvite = ?, LocalEvento = ? WHERE IDEvento = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$dataEvento, $nomeEvento, $vendaDTEvento, $qtdConviteEvento, $idUsuario, $valorConvite, $localEvento, $idEvento]);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Evento atualizado com sucesso!"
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
    $idEvento = $_POST['IDEvento'] ?? null;

    if (!$idEvento) {
        $dados = array(
            "tipo" => "error",
            "mensagem" => "ID do Evento é obrigatório para exclusão!"
        );
    } else {
        try {
            $sql = "DELETE FROM evento WHERE IDEvento = ?";
            $stmt = $conn->prepare($sql);
            $stmt->execute([$idEvento]);

            $dados = array(
                "tipo" => "success",
                "mensagem" => "Evento deletado com sucesso!"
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
