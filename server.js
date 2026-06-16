const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// --- Import Models ---
const User = require('./models/User');
const Project = require('./models/Project');
const Proposal = require('./models/Proposal');

const app = express();
app.use(cors());
app.use(express.json());

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/freelancemarket')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

// ==========================================
// 1. AUTHENTICATION ROUTES
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, skills, bio } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role, skills, bio });
    
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error registering user' });
  }
});

// ==========================================
// 2. PROJECT ROUTES
// ==========================================
app.post('/api/projects', async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find({ status: 'open' }).populate('clientId', 'name');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// ==========================================
// 3. PROPOSAL ROUTES
// ==========================================
app.post('/api/proposals', async (req, res) => {
  try {
    const newProposal = new Proposal(req.body);
    await newProposal.save();
    res.status(201).json(newProposal);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit proposal' });
  }
});

// ==========================================
// 4. AI INTEGRATION ROUTE (The Bridge)
// ==========================================
app.post('/api/ai/generate', async (req, res) => {
  try {
    // 👇 The final cloud bridge connection 👇
    const pythonResponse = await fetch('https://freelancer-ai-engine.onrender.com/api/generate-proposal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });

    const data = await pythonResponse.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("AI Bridge Error:", error);
    res.status(500).json({ error: 'Failed to communicate with AI engine' });
  }
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));