const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- PATHS ---------------- */
const FRONTEND_ROOT = path.join(__dirname, "../../frontend/src");
const PAGES = path.join(FRONTEND_ROOT, "pages");

/* ---------------- STATIC FILES ---------------- */
app.use("/css", express.static(path.join(FRONTEND_ROOT, "css")));
app.use("/js", express.static(path.join(FRONTEND_ROOT, "js")));

/* ---------------- ROUTES ---------------- */

// HOME
app.get("/", (req, res) => {
  res.sendFile(path.join(PAGES, "Home.html"));
});

// LOGIN
app.get("/login", (req, res) => {
  res.sendFile(path.join(PAGES, "Login.html"));
});

// REGISTER
app.get("/register", (req, res) => {
  res.sendFile(path.join(PAGES, "Register.html"));
});

// USER DASHBOARD
app.get("/user", (req, res) => {
  res.sendFile(path.join(PAGES, "UserDashboard.html"));
});

// ✅ CHATBOT (THIS MUST WORK)
app.get("/chatbot", (req, res) => {
  res.sendFile(path.join(PAGES, "Chatbot.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(PAGES, "AdminDashboard.html"));
});


/* ---------------- TEST API ---------------- */
app.get("/api/test", (req, res) => {
  res.json({ status: "Backend OK" });
});

/* ---------------- START SERVER ---------------- */
app.listen(PORT, () => {
  console.log("⚡ Smart Energy Server Running");
  console.log("🌐 http://localhost:" + PORT);
});
