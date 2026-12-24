const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Optional: Agar public folder mein images/css ho toh
app.use(express.static(path.join(__dirname, "public")));

// Dynamic maintenance data (yahan se text/progress easily change karein)
const maintenanceData = {
  brand: "cloudfair",
  statusText: "Maintenance Active",
  eyebrow: "Scheduled Upgrade",
  titleLine1: "We’ll be back",
  titleLine2: "shortly.",
  description:
    "We are currently upgrading our servers and applying important performance improvements. Your data is completely safe—please check back in a few minutes.",
  progress: 72,
  estTime: "Est. ~15 mins",
  supportEmail: "support@cloudfair.example",
  year: new Date().getFullYear(),
};

// Koi bhi page, route, ya HTTP method (GET/POST/etc.) aaye -> yahi maintenance page dikhao
app.use((req, res) => {
  res.status(503).render("maintenance", {
    ...maintenanceData,
    requestedPath: req.originalUrl,
  });
});

app.listen(PORT, () => {
  console.log(`Maintenance server running at http://localhost:${PORT}`);
});