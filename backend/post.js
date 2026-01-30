import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: String, required: true },
  profilePicture: { type: String, default: '👤' },
  createdAt: { type: Date, default: Date.now },
  likes: { type: Number, default: 0 }
});

const Post = mongoose.model('Post', postSchema);

export default Post;
