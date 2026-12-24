const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Optional: Agar public folder mein images/css ho toh
app.use(express.static(path.join(__dirname, "public")));

// Dynamic data (yahan se text/contact details easily change karein)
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

const developerData = {
  brand: "cloudfair",
  devName: "Sovik",
  role: "Lead Developer / Technical Support",
  email: "support@cloudfair.example",
  phone: "+91 00000 00000", // Apna actual number ya WhatsApp link yahan dalein
  whatsapp: "https://wa.me/910000000000",
  year: new Date().getFullYear(),
};

// Admin routes (/admin ya /admin/kuch-bhi) -> Contact Developer page
app.use("/admin", (req, res) => {
  res.status(503).render("contact-developer", {
    ...developerData,
    requestedPath: req.originalUrl,
  });
});

// Baaki sabhi User routes (/, /about, /login, etc.) -> Maintenance page
app.use((req, res) => {
  res.status(503).render("maintenance", {
    ...maintenanceData,
    requestedPath: req.originalUrl,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});