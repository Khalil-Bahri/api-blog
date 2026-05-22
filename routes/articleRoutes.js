const express = require("express");
const router = express.Router();

const {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  searchArticles,
} = require("../controllers/articleController");

const { validateArticle, checkValidation } = require("../middleware/validator");

router
  .route("/")
  .get(getArticles)
  .post(validateArticle, checkValidation, createArticle);

router.get("/search/:query", searchArticles);

router
  .route("/:id")
  .get(getArticleById)
  .put(validateArticle, checkValidation, updateArticle)
  .delete(deleteArticle);

module.exports = router;
