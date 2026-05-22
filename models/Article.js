const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, "Le titre est requis"],
      trim: true,
      maxlength: [100, "Maximum 100 caractères"],
    },
    contenu: {
      type: String,
      required: [true, "Le contenu est requis"],
      minlength: [50, "Minimum 50 caractères"],
    },
    auteur: {
      type: String,
      required: [true, "L'auteur est requis"],
      trim: true,
    },
    categorie: {
      type: String,
      enum: ["Tech", "Science", "Culture", "Sport"],
      required: true,
    },
    publie: {
      type: Boolean,
      default: false,
    },
    vues: {
      type: Number,
      default: 0,
    },
    tags: [String],
  },
  { timestamps: true },
);

articleSchema.index({ titre: "text", contenu: "text" });

module.exports = mongoose.model("Article", articleSchema);
