const Article = require("../models/Article");
const asyncHandler = require("../utils/asyncHandler");

// GET all articles
exports.getArticles = asyncHandler(async (req, res) => {
  const { categorie, publie } = req.query;
  const filter = {};

  if (categorie) filter.categorie = categorie;
  if (publie) filter.publie = publie === "true";

  const articles = await Article.find(filter)
    .sort({ createdAt: -1 })
    .select("-__v");

  res.status(200).json({
    success: true,
    count: articles.length,
    data: articles,
  });
});

// GET one article by ID
exports.getArticleById = asyncHandler(async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) {
    return res.status(404).json({
      success: false,
      error: "Article introuvable",
    });
  }

  article.vues += 1;
  await article.save();

  res.status(200).json({
    success: true,
    data: article,
  });
});

// POST create article
exports.createArticle = asyncHandler(async (req, res) => {
  const article = await Article.create(req.body);

  res.status(201).json({
    success: true,
    data: article,
  });
});

// PUT update article
exports.updateArticle = asyncHandler(async (req, res) => {
  const article = await Article.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!article) {
    return res.status(404).json({
      success: false,
      error: "Article introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: article,
  });
});

// DELETE article
exports.deleteArticle = asyncHandler(async (req, res) => {
  const article = await Article.findByIdAndDelete(req.params.id);

  if (!article) {
    return res.status(404).json({
      success: false,
      error: "Article introuvable",
    });
  }

  res.status(200).json({
    success: true,
    data: {},
    message: "Article supprimé",
  });
});

// SEARCH articles
exports.searchArticles = asyncHandler(async (req, res) => {
  const articles = await Article.find({
    $text: { $search: req.params.query },
  }).select("-__v");

  res.status(200).json({
    success: true,
    count: articles.length,
    data: articles,
  });
});
