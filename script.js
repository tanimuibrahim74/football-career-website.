// ================= QUOTE API =================

// Selects the HTML element where the quote text will appear
const quoteText = document.getElementById("quote-text");

// Selects the HTML element where the quote author will appear
const quoteAuthor = document.getElementById("quote-author");

// URL of the Quotable API that returns a random motivational quote
const quoteAPI = "https://api.quotable.io/random";

// Function to fetch a motivational quote from the API
async function getMotivationQuote() {
  try {
    // Sends a request to the quote API
    const response = await fetch(quoteAPI);

    // Converts the API response into JSON format
    const data = await response.json();

    // Inserts the quote text into the HTML
    quoteText.textContent = data.content;

    // Inserts the quote author into the HTML
    quoteAuthor.textContent = data.author;

  } catch (error) {
    // If the API fails, display a fallback quote
    quoteText.textContent =
      "Always train hard, work harder, never give up, never give in and believe in you.";

    // Fallback author
    quoteAuthor.textContent = "- MARCUS RASHFORD -";
  }
}

// Runs the quote function when the page loads
getMotivationQuote();


// ================= MARCUS RASHFORD API =================

// Selects the player image element
const playerImg = document.getElementById("player-img");

// Selects the player name element
const playerName = document.getElementById("player-name");

// Selects the player team element
const playerTeam = document.getElementById("player-team");

// Selects the player position element
const playerPosition = document.getElementById("player-position");

// Sets initial loading text before API data arrives
playerName.textContent = "Loading...";
playerTeam.textContent = "Loading...";
playerPosition.textContent = "";

// Sets a default fallback image
playerImg.src = "images/10.jpg";

// API-Football endpoint to search for Marcus Rashford
const rashfordAPI =
  "https://api-football-v1.p.rapidapi.com/v3/players?search=Rashford";

// Function to fetch Marcus Rashford data from API-Football
async function getRashfordData() {
  try {
    // Sends request to API-Football with authentication headers
    const response = await fetch(rashfordAPI, {
      method: "GET",
      headers: {
        // API key used to authenticate the request
        "X-RapidAPI-Key": "YOUR_API_KEY_HERE",

        // Required host header for RapidAPI
        "X-RapidAPI-Host": "api-football-v1.p.rapidapi.com"
      }
    });

    // Converts response into JSON
    const data = await response.json();

    // Checks if the API returned valid player data
    if (!data.response || data.response.length === 0) {
      throw new Error("No player data returned");
    }

    // Extracts player information
    const player = data.response[0].player;

    // Extracts statistics (team, position, etc.)
    const stats = data.response[0].statistics[0];

    // Inserts player name into the page
    playerName.textContent = player.name;

    // Inserts team name into the page
    playerTeam.textContent = stats.team.name;

    // Inserts playing position into the page
    playerPosition.textContent = stats.games.position;

    // Updates player image if the API provides one
    if (player.photo) {
      playerImg.src = player.photo;
    }

  } catch (error) {
    // Logs the error to the browser console (for debugging)
    console.error("Rashford API error:", error);

    // Fallback content if API fails
    playerName.textContent = "Marcus Rashford";
    playerTeam.textContent = "Manchester United";
    playerPosition.textContent = "Forward";
    playerImg.src = "images/10.jpg";
  }
}

// Runs the Rashford API function when the page loads
getRashfordData();
