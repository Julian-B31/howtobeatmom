// justes des logs 
console.log('https://cors-anywhere.herokuapp.com/corsdemo');
console.log('76561198139137226');
console.log('76561198141157654');

// clé API Steam + ID du jeu Binding of Isaac
const API_KEY = '3AD321103D9AAAAB2236B6DE1DFB5F8B';
const appId = '250900';

// proxy pour contourner le blocage CORS
const proxy = 'https://cors-anywhere.herokuapp.com/';

// récupération des éléments HTML 
const inputSteamId = document.getElementById('steamID');
const searchIcon = document.getElementById('searchIcon');
const succesContainer = document.getElementById('succesContainer');
const titre = document.querySelector('h1');

// clic sur la loupe → lance la recherche de succès
searchIcon.addEventListener('click', () => {
  const steamId = inputSteamId.value.trim(); // on enlève les espaces
  if (!steamId) {
    alert("Merci d'entrer un Steam ID"); // si rien est mis
    return;
  }
  getAchievements(steamId);
});

// pour aussi lancer avec la touche Entrée
inputSteamId.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const steamId = inputSteamId.value.trim();
    if (!steamId) {
      alert("Merci d'entrer un Steam ID");
      return;
    }
    getAchievements(steamId);
  }
});

// ici on va chercher les succès via l’API Steam
async function getAchievements(steamId) {
  titre.textContent = ""; // on vide le titre
  succesContainer.innerHTML = ""; // on vide le conteneur des succès

  // URLs de l'API Steam pour les succès + schéma du jeu
  const succesUrl = `https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/?key=${API_KEY}&steamid=${steamId}&appid=${appId}`;
  const listeUrl = `https://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/?key=${API_KEY}&appid=${appId}`;

  try {
    // on récupère les succès du joueur
    console.log('Récupération des succès du joueur...');
    const reponseJoueur = await fetch(proxy + succesUrl);
    const dataJoueur = await reponseJoueur.json();
    console.log('Succès du joueur :', dataJoueur);

    // ensuite on récupère les infos de base du jeu (nom, icônes, etc.)
    console.log('Récupération du schéma...');
    const reponseListe = await fetch(proxy + listeUrl);
    const dataListe = await reponseListe.json();
    console.log('Schéma des succès :', dataListe);

    // on récupère juste les tableaux voulues
    const succesJoueur = dataJoueur.playerstats.achievements;
    const succesListe = dataListe.game.availableGameStats.achievements;

    // si l'utilisateur n’a pas le jeu ou aucun succès
    if (!succesJoueur || succesJoueur.length === 0) {
      titre.textContent = "Cet utilisateur ne possède pas le jeu.";
      return;
    }

    // on parcourt chaque succès du joueur
    succesJoueur.forEach(achJoueur => {
      // on récupère les infos du schéma pour matcher avec l’API
      const schema = succesListe.find(function (succes) {
        return succes.name === achJoueur.apiname;
      });

      if (schema === undefined) {
        return; // si on ne trouve pas le succès dans le schéma, on arrête cette boucle
      }

      // on crée un bloc div pour afficher le succès
      const div = document.createElement('div');
      div.classList.add('achievement'); // classe pour le style

      if (achJoueur.achieved === 0) {
        div.classList.add('locked'); // si pas déverrouillé, on ajoute la classe "locked"
      }

      // image
      const img = document.createElement('img');
      img.src = achJoueur.achieved ? schema.icon : schema.icongray;
      img.alt = schema.displayName;

      // conteneur infos
      const info = document.createElement('div');
      info.classList.add('achievement-info');

      // titre
      const title = document.createElement('div');
      title.classList.add('achievement-title');
      title.textContent = schema.displayName;

      // description
      const desc = document.createElement('div');
      desc.classList.add('achievement-desc');
      desc.textContent = schema.description || "";

      // assemblage DOM
      info.appendChild(title);
      info.appendChild(desc);
      div.appendChild(img);
      div.appendChild(info);

      // clic = redirection
      div.addEventListener('click', () => {
        window.location.href = `./ficheSucces.php?succes=${encodeURIComponent(schema.name)}&steamid=${encodeURIComponent(steamId)}`;
      });

      // ajout du bloc succès dans le conteneur
      succesContainer.appendChild(div);
    });

    // une fois que tout est affiché, on remet le titre
    titre.textContent = "Mes Succès";

  } catch (err) {
    // en cas d’erreur API, réseau, mauvais ID, etc.
    console.error(err);
    titre.textContent = "Erreur : ID invalide ou problème réseau.";
  }
}
