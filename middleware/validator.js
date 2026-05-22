const { body, validationResult } = require("express-validator");

exports.validateArticle = [
  body("titre")
    .trim()
    .notEmpty()
    .withMessage("Le titre est requis")
    .isLength({ min: 5, max: 100 })
    .withMessage("Titre entre 5 et 100 caractères"),

  body("contenu")
    .trim()
    .notEmpty()
    .withMessage("Le contenu est requis")
    .isLength({ min: 50 })
    .withMessage("Minimum 50 caractères"),

  body("auteur").trim().notEmpty().withMessage("L'auteur est requis"),

  body("categorie")
    .isIn(["Tech", "Science", "Culture", "Sport"])
    .withMessage("Catégorie invalide"),

  body("tags").optional().isArray().withMessage("Tags doit être un tableau"),
];

exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};
