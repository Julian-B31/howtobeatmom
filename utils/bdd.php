<?php
// Puisque env.php existe, corrigeons le chemin d'inclusion
require_once __DIR__ . '/./env.php';

function connectBDD() {
    try {
        $pdo = new \PDO(
            'mysql:host=' . BDD_SERVER . ';dbname=' . BDD_NAME . ';charset=utf8',
            BDD_LOGIN,
            BDD_PASSWORD, 
            [
                \PDO::ATTR_ERRMODE => \PDO::ERRMODE_EXCEPTION,
                \PDO::ATTR_DEFAULT_FETCH_MODE => \PDO::FETCH_ASSOC
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        die("Database connection failed: " . $e->getMessage());
    }
}
?>