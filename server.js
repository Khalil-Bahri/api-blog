require("dotenv").config();
const express = require("express");
const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorHandler");
const articleRoutes = require("./routes/articleRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API Blog",
    endpoints: {
      articles: "/api/articles",
    },
  });
});

app.use("/api/articles", articleRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
});
