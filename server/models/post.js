const mongoose = require('mongoose')
const {Schema} = mongoose

const postSchema = new Schema({
  usernames: [String], // recipients
  message: String,     // the text content
  code: Number,        // 5-digit retrieval code
  createdAt: { type: Date, default: Date.now },
});

const PostModel = mongoose.model("Post", postSchema);

module.exports = PostModel