import { getAllPosts, createPost, deletePost } from '../models/blogModel.js';

export async function listPosts(req, res) {
    try {
        const posts = await getAllPosts();
        res.json(posts);
    } catch (err) {
        console.error('listPosts error:', err);
        res.status(500).json({ message: 'Failed to fetch posts.' });
    }
}

export async function publishPost(req, res) {
    const { title, content } = req.body ?? {};
    if (!title?.trim() || !content?.trim()) {
        return res.status(400).json({ message: 'title and content are required.' });
    }
    try {
        const post = await createPost({ title: title.trim(), content: content.trim() });
        res.status(201).json(post);
    } catch (err) {
        console.error('publishPost error:', err);
        res.status(500).json({ message: 'Failed to publish post.' });
    }
}

export async function removePost(req, res) {
    const { id } = req.params;
    try {
        const deleted = await deletePost(id);
        if (!deleted) return res.status(404).json({ message: 'Post not found.' });
        res.json({ success: true });
    } catch (err) {
        console.error('removePost error:', err);
        res.status(500).json({ message: 'Failed to delete post.' });
    }
}
