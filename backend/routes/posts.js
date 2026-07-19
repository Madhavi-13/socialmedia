const express = require("express");
const router = express.Router();

const Post = require("../Scripts/models/Post");
const auth = require("../middleware/auth");

// =============================
// Create Post
// =============================

router.post("/", auth, async (req, res) => {

    try {

        const post = new Post({

            user: req.user.id,

            content: req.body.content

        });

        await post.save();

        const newPost = await Post.findById(post._id)
            .populate("user", "name profile");

        res.status(201).json(newPost);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =============================
// Get All Posts
// =============================

router.get("/", async (req, res) => {

    try {

        const posts = await Post.find()
            .populate("user", "name profile")
            .sort({ createdAt: -1 });

        res.json(posts);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =============================
// Like Post
// =============================

router.put("/like/:id", auth, async (req, res) => {

    try {

        const post = await Post.findById(req.params.id);

        if (!post) {

            return res.status(404).json({
                message: "Post not found"
            });

        }

        if (!post.likes.includes(req.user.id)) {

            post.likes.push(req.user.id);

            await post.save();

        }

        res.json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =============================
// Add Comment
// =============================

router.post("/comment/:id", auth, async (req, res) => {

    try {

        const post = await Post.findById(req.params.id);

        if (!post) {

            return res.status(404).json({
                message: "Post not found"
            });

        }

        post.comments.push({

            user: req.user.id,

            text: req.body.text

        });

        await post.save();

        res.json(post);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

// =============================
// Delete Post
// =============================

router.delete("/:id", auth, async (req, res) => {

    try {

        const post = await Post.findById(req.params.id);

        if (!post) {

            return res.status(404).json({
                message: "Post not found"
            });

        }

        if (post.user.toString() !== req.user.id) {

            return res.status(403).json({
                message: "Unauthorized"
            });

        }

        await post.deleteOne();

        res.json({
            message: "Post deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;