const API_KEY = "3AD321103D9AAAAB2236B6DE1DFB5F8B";
const appId = "250900";
const proxy = "https://cors-anywhere.herokuapp.com/";

// Récupérer les paramètres dans l'URL
const params = new URLSearchParams(window.location.search);
const succesId = params.get("succes");
const steamId = params.get("steamid"); // récupéré depuis la page précédente

async function loadSucces(succesId, steamId) {
  if (!succesId) {
    document.querySelector(".achievement-title").textContent = "Aucun succès sélectionné";
    return;
  }

  try {
    // --- Charger le schéma du jeu ---
    const schemaUrl = `https://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/?key=${API_KEY}&appid=${appId}`;
    const schemaRes = await fetch(proxy + schemaUrl);
    const schemaData = await schemaRes.json();
    const succesListe = schemaData.game.availableGameStats.achievements;
    const schema = succesListe.find(s => s.name === succesId);

    if (!schema) {
      document.querySelector(".achievement-title").textContent = "Succès inconnu";
      return;
    }

    // --- Charger le statut du joueur si SteamID fourni ---
    let playerAchievement = null;
    if (steamId) {
      const playerUrl = `https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/?key=${API_KEY}&steamid=${steamId}&appid=${appId}`;
      const playerRes = await fetch(proxy + playerUrl);
      const playerData = await playerRes.json();
      playerAchievement = playerData.playerstats.achievements.find(a => a.apiname === succesId);
    }

    // --- Injecter les infos dans la page ---
    document.querySelector(".achievement-title").textContent = schema.displayName;
    document.querySelectorAll(".info-section .info-content")[0].textContent = schema.description || "Pas de description.";
    document.querySelectorAll(".info-section .info-content")[1].textContent = "⚡ Donnée non dispo via API — complète ici si tu veux.";
    document.querySelectorAll(".info-section .info-content")[2].textContent = "Astuce personnalisée à ajouter.";
    document.querySelector(".achievement-icon").innerHTML = `<img src="${schema.icon}" alt="${schema.displayName}">`;

    // --- Badge OBETNU / NON OBTENU ---
    const badge = document.querySelector(".status-badge");
    if (playerAchievement && playerAchievement.achieved === 1) {
      badge.textContent = "OBTENU";
    } else {
      badge.textContent = "NON OBTENU";
    }

  } catch (err) {
    console.error(err);
    document.querySelector(".achievement-title").textContent = "Erreur lors du chargement";
  }
}

// Lancer la fonction
loadSucces(succesId, steamId);


// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.add-comment-btn'); // sélectionne le bouton par sa classe
    const form = document.getElementById('comment-form');

    if (btn && form) {
        btn.addEventListener('click', () => {
            if (form.style.display === 'none' || form.style.display === '') {
                form.style.display = 'block';
            } else {
                form.style.display = 'none';
            }
        });
    }
});