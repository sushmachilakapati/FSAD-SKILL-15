// ================= LOGIN FUNCTION =================
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:1879/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Invalid Credentials");
        }
        return response.json();
    })
    .then(data => {
        // Save token & role
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        alert("Login Success ✅");

        // Redirect to dashboard
        window.location.href = "dashboard.html";
    })
    .catch(error => {
        alert("Login Failed ❌");
        console.error(error);
    });
}


// ================= LOAD DASHBOARD =================
function loadDashboard() {
    const role = localStorage.getItem("role");

    document.getElementById("welcome").innerText = "Welcome " + role;

    // Role-based UI
    if (role === "ADMIN") {
        document.getElementById("adminSection").style.display = "block";
    } else {
        document.getElementById("adminSection").style.display = "none";
    }
}


// ================= ADD USER (ADMIN) =================
function addUser() {
    const token = localStorage.getItem("token");

    const username = document.getElementById("newUsername").value;
    const password = document.getElementById("newPassword").value;
    const role = document.getElementById("newRole").value;

    fetch("http://localhost:1879/admin/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
            username: username,
            password: password,
            role: role
        })
    })
    .then(res => res.text())
    .then(data => {
        alert("User Added ✅");
    })
    .catch(err => {
        alert("Error ❌");
        console.error(err);
    });
}


// ================= DELETE USER (ADMIN) =================
function deleteUser() {
    const token = localStorage.getItem("token");
    const username = document.getElementById("deleteUsername").value;

    fetch(`http://localhost:1879/admin/delete/${username}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(res => res.text())
    .then(data => {
        alert("User Deleted ✅");
    })
    .catch(err => {
        alert("Error ❌");
        console.error(err);
    });
}


// ================= VIEW PROFILE =================
function viewProfile() {
    const token = localStorage.getItem("token");

    fetch("http://localhost:1879/user/profile", {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("profile").innerText =
            "Username: " + data.username + " | Role: " + data.role;
    })
    .catch(err => {
        alert("Error fetching profile ❌");
        console.error(err);
    });
}


// ================= LOGOUT =================
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}