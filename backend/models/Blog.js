const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'A blog must have a title'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'A blog must have content']
    },
    image: {
        type: String,
        required: [true, 'A blog must have a thumbnail image']
    },
    author: {
        type: String,
        default: 'Admin'
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const Blog = mongoose.model('Blog', blogSchema);
module.exports = Blog;
