// Register User
function registerUser(event) {
    event.preventDefault();
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;

    if (localStorage.getItem(username)) {
        alert("User already exists!");
    } else {
        localStorage.setItem(username, password);
        alert("Registration Successful! Please Login.");
        window.location.href = "login.html";
    }
}

// Login User
function loginUser(event) {
    event.preventDefault();
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let storedPassword = localStorage.getItem(username);

    if (storedPassword === password) {
        localStorage.setItem("loggedInUser", username);
        alert("Login Successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid Credentials!");
    }
}

// Check Login Status
function checkLogin() {
    let user = localStorage.getItem("loggedInUser");
    if (!user) {
        alert("Please Login First!");
        window.location.href = "login.html";
    } else {
        document.getElementById("welcomeText").innerText = `Welcome, ${user}!`;
    }
}

// Logout User
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
