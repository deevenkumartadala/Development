// Task A: Select elements
const loadUsersBtn = document.getElementById("loadUsers");
const statusText = document.getElementById("status");
const userContainer = document.getElementById("userContainer");

const API_URL = "https://jsonplaceholder.typicode.com/users";

// Task B: Create an async function
async function fetchUsers(url = API_URL) {
  statusText.textContent = "Loading users...";
  statusText.style.color = "#2563eb";
  userContainer.innerHTML = ""; // Clear previous cards

  try {
    const response =await fetch(url);

    // Check response.ok (handles 404, 500, etc.)
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // Check for empty data
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("No user data returned from the API.");
    }

    return data;
  } catch (error) {
    // Re-throw so the caller can handle UI updates, or handle directly
    throw error;
  }
}

// Task C: Display users
function displayUsers(users) {
  const cardsHTML = users
    .map((user) => {
      return `
        <article class="user-card">
          <h2>${user.name}</h2>
          <div class="username">@${user.username}</div>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>City:</strong> ${user.address.city}</p>
          <p><strong>Company:</strong> ${user.company.name}</p>
        </article>
      `;
    })
    .join("");

  userContainer.innerHTML = cardsHTML;
}

// Task E: Analyzer
function analyzeUsers(users, targetCity = "Gwenborough") {
  // Total users using reduce()
  const totalUsers = users.reduce((count) => count + 1, 0);

  // Users from a specific city using filter()
  const usersInCity = users.filter(
    (user) => user.address.city.toLowerCase() === targetCity.toLowerCase()
  );

  // All usernames using map()
  const allUsernames = users.map((user) => user.username);

  // All company names using map()
  const allCompanies = users.map((user) => user.company.name);

  return {
    totalUsers,
    usersInCity,
    allUsernames,
    allCompanies,
  };
}

// Task D: Event listener
loadUsersBtn.addEventListener("click", async () => {
  try {
    const users = await fetchUsers();
    displayUsers(users);

    // Run analyzer and log results to console
    const analysis = analyzeUsers(users, "Gwenborough");
    console.log("--- User Data Analysis ---", analysis);

    statusText.textContent = `Successfully loaded ${analysis.totalUsers} users! (Check console for full analysis)`;
    statusText.style.color = "#16a34a";
  } catch (error) {
    statusText.textContent = `Failed to load users: ${error.message}`;
    statusText.style.color = "#dc2626";
    console.error("Fetch Error:", error);
  }
});
