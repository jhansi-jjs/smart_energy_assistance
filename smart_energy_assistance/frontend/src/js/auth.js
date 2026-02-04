function login() {
  const role = document.getElementById("role").value;

  if (!role) {
    alert("Select role");
    return;
  }

  if (role === "admin") {
    window.location.href = "AdminDashboard.html";
  } else {
    window.location.href = "UserDashboard.html";
  }
}
