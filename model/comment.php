<?php
include_once "./utils/bdd.php";

    // Ajouter un commentaire
    function add($nom, $message, $Id_Users) {
        try {
        $request = "INSERT INTO Commentaires (nom, message, Id_Users) VALUES (?, ?, ?)";
        $req = connectBDD()->prepare($request);
        $req->bindParam(1, $nom, \PDO::PARAM_STR);
        $req->bindParam(2, $message, \PDO::PARAM_STR);
        $req->bindParam(3, $Id_Users, \PDO::PARAM_INT);
        $req->execute();
    } catch(\Exception $e) {
        throw new \Exception($e->getMessage());
    }}

    // Récupérer tous les commentaires
    function getAll() {
        try {
        $request = "SELECT c.Id_Commentaires, c.nom, c.message, c.datePublication, c.Id_Users 
                FROM Commentaires c
                ORDER BY c.datePublication DESC";
        $req = connectBDD()->prepare($request);
        $req->execute();
        return $req->fetchAll(\PDO::FETCH_ASSOC);

    } catch(\Exception $e) {
        throw new \Exception($e->getMessage());
    }}
?>