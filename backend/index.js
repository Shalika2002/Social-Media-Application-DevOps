import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import User from './user.js';
import Post from './post.js';

const app = express();
const port = 3000;

mongoose.connect('mongodb://mongo:27017/database').then(() => {
    console.log('Successfully connected to MongoDB');
}).catch(err => {
    console.error('Connection error', err);
    process.exit();
});

app.use(cors());
app.use(express.json());


app.post('/signup', async (req, res) => {
    try {
        const { username, password } = req.body;

        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(409).json({ message: 'Username already taken' });
        }

        const user = new User({ 
            username, 
            password,
            profilePicture: '👤',
            email: '',
            bio: ''
        });
        await user.save();

        // Return user without password
        const userResponse = {
            _id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            profilePicture: user.profilePicture,
            createdAt: user.createdAt
        };

        res.status(201).json({ message: 'Sign up successful', user: userResponse });
    } catch (e) {
        console.error(e);
        res.status(500).send('Error signing up');
    }
});


app.post('/signin', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({
           username: username,
           password: password,
        });

        if (user) {
            // Return user without password
            const userResponse = {
                _id: user._id,
                username: user.username,
                email: user.email,
                bio: user.bio,
                profilePicture: user.profilePicture,
                createdAt: user.createdAt
            };
            res.json({ message: 'Sign in successful', user: userResponse });
        } else {
            res.status(401).send('Invalid credentials');
        }
    } catch (e) {
         console.error(e);
        res.status(500).send('Error signing in');
    }
});

// User Profile APIs
app.get('/users/:username', async (req, res) => {
    try {
        const user = await User.findOne({ username: req.params.username });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // Don't send password
        const userProfile = {
            _id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            profilePicture: user.profilePicture,
            createdAt: user.createdAt
        };
        res.json(userProfile);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Error fetching user profile' });
    }
});

app.put('/users/:username', async (req, res) => {
    try {
        const { email, bio, profilePicture } = req.body;
        const user = await User.findOneAndUpdate(
            { username: req.params.username },
            { 
                email: email || '',
                bio: bio || '',
                profilePicture: profilePicture || '👤'
            },
            { new: true }
        );
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Return updated user without password
        const userProfile = {
            _id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            profilePicture: user.profilePicture,
            createdAt: user.createdAt
        };
        res.json(userProfile);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Error updating user profile' });
    }
});

// Posts API
app.get('/posts', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 }).limit(100);
        res.json(posts);
    } catch (e) {
        console.error(e);
        res.status(500).send('Error fetching posts');
    }
});

app.get('/posts/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).send('Post not found');
        res.json(post);
    } catch (e) {
        console.error(e);
        res.status(500).send('Error fetching post');
    }
});

app.post('/posts', async (req, res) => {
    try {
        const { title, body, author, profilePicture } = req.body;
        if (!title || !body || !author) return res.status(400).send('Missing fields');
        const post = new Post({ 
            title, 
            body, 
            author,
            profilePicture: profilePicture || '👤'
        });
        await post.save();
        res.status(201).json(post);
    } catch (e) {
        console.error(e);
        res.status(500).send('Error creating post');
    }
});



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
