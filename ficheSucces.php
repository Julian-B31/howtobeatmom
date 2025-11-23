<?php
require './utils/bdd.php' ;
require './model/comment.php';

$Id_Users = 1;

// Si formulaire soumis
if(isset($_POST['auteur'], $_POST['message'])) {
    add( $_POST['auteur'], $_POST['message'], $Id_Users);
    header('Location: ' . $_SERVER['PHP_SELF']);
}

// Récupérer tous les commentaires
$comments = getAll();
?>

<!DOCTYPE html>
<html lang="fr">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>How To Beat Mom</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Roboto:wght@400;700&display=swap" rel="stylesheet">
  <link href="https://fonts.cdnfonts.com/css/upheaval" rel="stylesheet">
  <link rel="stylesheet" href="./src/css/ficheSuccesStyle.css">
</head>

<body>
  <header>
    <div class="logo">
      <img src="./src/image/logo.jpg" alt="Logo">
    </div>
    <nav class="nav-links">
      <a href="./index.html">Accueil</a>
      <a href="./succes.html">Succès</a>
      <a href="#">
        Profil
        <img src="./src/image/tete.png" alt="Profil" class="profile-icon">
      </a>
    </nav>
  </header>

  <main>
    <div class="achievement-display">
      <div class="achievement-icon"></div>
      <div class="status-badge">OBTENU</div>
    </div>

    <div class="achievement-details">
      <h1 class="achievement-title">MAGDALEINE</h1>

      <div class="info-section">
        <div class="info-label">Comment obtenir le succès :</div>
        <div class="info-content">Have 7 or more Red Heart Containers at one time</div>
      </div>

      <div class="divider"></div>

      <div class="info-section">
        <div class="info-label">Que débloque le succès :</div>
        <div class="info-content">Le personnage Magdaleine</div>
      </div>

      <div class="divider"></div>

      <div class="info-section">
        <div class="info-label">Astuce pour obtenir le succès :</div>
        <div class="info-content">
          Duis vitae ultrices tellus. Mauris aliquam bibendum lorem, non imperdiet sem congue aliquam. Vestibulum tempor
          consectetur commodo Duis vitae ultrices tellus. Mauris aliquam bibendum lorem, non imperdiet sem congue
        </div>
      </div>
    </div>

    <div class="comments-section">
      <div class="comments-header">
        <h2 class="comments-title">COMMENTAIRES</h2>
        <div class="vote-buttons">
          <img src="./src/image/arrow.png" alt="">
        </div>
      </div>

      <!-- Affichage de tous les commentaires depuis la BDD -->
      <?php foreach($comments as $c): ?>
      <div class="comment">
        <div class="comment-left">
          <div class="comment-avatar"></div>
          <div class="comment-author"><?= htmlspecialchars($c['nom']) ?></div>
        </div>
        <div class="comment-right">
          <div class="comment-text"><?= htmlspecialchars($c['message']) ?></div>
          <div class="comment-actions">
            <button class="heart-btn"></button>
          </div>
        </div>
      </div>
      <?php endforeach; ?>

      <!-- Bouton pour afficher le formulaire -->
      <button class="add-comment-btn">Ajouter un commentaire</button>

      <!-- Formulaire caché -->
      <div id="comment-form" style="display:none;">
        <form method="POST">
          <label for="auteur">Nom :</label><br>
          <input type="text" id="auteur" name="auteur" placeholder="Votre nom" required><br><br>

          <label for="message">Message :</label><br>
          <textarea id="message" name="message" placeholder="Votre commentaire" required></textarea><br><br>

          <button type="submit" class="comment-button">Envoyer</button>
        </form>
      </div>
    </div>
  </main>

  <footer>
    <div class="footerDiv">
      <p>&copy; 2025 How To Beat Mom. Tous droits réservés.</p>
    </div>
  </footer>

  <script src="./src/js/script_fichesucces.js"></script>
</body>
</html>
