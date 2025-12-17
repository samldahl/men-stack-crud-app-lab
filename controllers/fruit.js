const express = require('express');
const router = express.Router();
const Produce = require("../models/produceMetaData.js");


// The '/' means root, and since we're in a produce controller,
// its all assuming '/produce'

// GET /produce
router.get("/", async (req, res) => {
  const allProduce = await Produce.find();
  res.render("produce/index.ejs", { produce: allProduce });
});

// GET /produce/new
router.get("/new", (req, res) => {
  res.render("produce/new.ejs");
});

// POST /produce
router.post("/", async (req, res) => {
  await Produce.create(req.body);
  res.redirect("/produce");
});

// GET /produce/:produceId/edit
router.get("/:produceId/edit", async (req, res) => {
  const foundProduce = await Produce.findById(req.params.produceId);
  res.render("produce/edit.ejs", { produce: foundProduce });
});

// PUT /produce/:produceId
router.put("/:produceId", async (req, res) => {
  await Produce.findByIdAndUpdate(req.params.produceId, req.body);
  res.redirect(`/produce/${req.params.produceId}`);
});

// DELETE /produce/:produceId
router.delete("/:produceId", async (req, res) => {
  await Produce.findByIdAndDelete(req.params.produceId);
  res.redirect("/produce");
});

// GET /produce/:produceId
router.get("/:produceId", async (req, res) => {
  const foundProduce = await Produce.findById(req.params.produceId);
  res.render("produce/show.ejs", { produce: foundProduce });
});

module.exports = router;
