const mongoose = require("mongoose");

const MonsterSchema = new mongoose.Schema({
  name: String,
  title: String,
  img: String,
  type: String,
  species: String,
  description: String
});

module.exports = mongoose.model("Monster", MonsterSchema);
