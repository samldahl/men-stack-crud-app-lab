// models/produceMetaData.js

const mongoose = require('mongoose');

const produceSchema = new mongoose.Schema({
  ItemImageUrl: String,
  ID: String,
  Name: String,
  Tags: String,
  Price: Number,
  ItemUnit: String,
  CreatedAt: String,
  UpdatedAt: String,
  ItemStatus: String,
});

const Produce = mongoose.model("Produce", produceSchema);

module.exports = Produce;