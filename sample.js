function showUser() {
    document.getElementById("roleSelection").style.display = "none";
    document.getElementById("userSection").style.display = "block";
}
function showAdmin() {
    document.getElementById("roleSelection").style.display = "none";
    document.getElementById("adminSection").style.display = "block";
}
function goBack() {
    document.getElementById("roleSelection").style.display = "block";
    document.getElementById("userSection").style.display = "none";
    document.getElementById("adminSection").style.display = "none";
}
function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
}
function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('backdrop');
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('show');
}
