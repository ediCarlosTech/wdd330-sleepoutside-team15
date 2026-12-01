import { loadheaderfooter } from "./utils.mjs";

loadheaderfooter();

const loginForm = document.querySelector("#loginForm");

const alertBox = document.querySelector("#login-alerts");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    if (alertBox) {
        alertBox.textContent = "";
        alertBox.classList.add("hide");
    }

    const url = "https://wdd330-backend-osp8.onrender.com/login";
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    const login =
    {
        method: "POST", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({"email": email, "password": password})
    }

    try {
        const data = await authenticate(url, login);
        console.log(data);
        const token = data.accessToken;
        sessionStorage.setItem("token", token);
        window.location.href = "../orders/index.html";
    }
    catch (error) {
        console.log(error);
        if (alertBox) {
            alertBox.textContent = error.message || "Login failed. Please check your credentials.";
            alertBox.classList.remove("hide");
        }
    }
})



async function authenticate(url, login) {
    try {
        const response = await fetch(url, login);
        if (response.ok) {
            const res = await response.json();
            return res;
        }
        else {
            const error = await response.json();
            throw new Error(error.message || "Login failed");  
        }
    }

    catch (error) {
        console.log("Login unsuccessful", error);
        throw error;
    }
}