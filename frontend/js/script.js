const API_URL = "http://127.0.0.1:8000";

async function signup() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.detail);
            return;
        }

        alert(data.message);
        window.location.href = "index.html";

    } catch (error) {
        console.error("Network error:", error);
        alert("Server not reachable");
    }
}

async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.detail);
            return;
        }

        // ✅ Store username
        localStorage.setItem("username", data.username);

        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("Network error:", error);
        alert("Server not reachable");
    }
}