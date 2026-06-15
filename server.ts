import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'MERCER_SUPER_DEC_KEY_2026';

// Global express middleware
app.use(express.json());

// Fallback Folder Setup for local development
const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const FEEDBACKS_FILE = path.join(DATA_DIR, 'feedbacks.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const ADMINS_FILE = path.join(DATA_DIR, 'admins.json');

// Ensure local fallback seed files exist
function initFallbackFiles() {
  if (!fs.existsSync(PROJECTS_FILE)) {
    const initialProjects = [
      {
        id: "proj-1",
        title: "ApexSecure Cryptic Gateway",
        description: "A secure systems reverse-proxy with built-in rate-limit protocols and JWT token auditing.",
        longDescription: "A specialized middleware gateway validating access credentials in sub-milliseconds. It maps client parameters safely, rejects malformed payloads, and acts as the perfect perimeter barrier against distributed security attacks.",
        status: "Completed",
        completionDate: "May 2026",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600&h=400",
        tags: ["TypeScript", "Node.js", "Express", "Sec-Headers"],
        githubUrl: "https://github.com/heisfabrice/apexsecure-gateway",
        demoUrl: "https://apexsecure-preview.io",
        features: [
          "Rigid cryptographic token inspections",
          "Dynamic IP tracking to prevent DDoS bursts",
          "Secure custom logging to prevent secret leaks"
        ]
      },
      {
        id: "proj-2",
        title: "Dollar.rw Candlestick Parser",
        description: "An automated charting visualizer parsing active market liquidity pools in real-time.",
        longDescription: "Designed for modern Forex traders, this utility aggregates price feeds, exposes significant candlestick imbalances, and supports secure local session configurations with optimized browser loading speeds.",
        status: "Completed",
        completionDate: "April 2026",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400",
        tags: ["React 19", "Tailwind CSS", "Recharts", "Interactive Canvas"],
        githubUrl: "https://github.com/heisfabrice/candle-parser",
        features: [
          "Real-time visual chart drawing engine",
          "Calculated risk allocation guides based on custom balance inputs",
          "Interactive multi-factor timeline comparisons"
        ]
      },
      {
        id: "proj-3",
        title: "APPEC Student Administration Engine",
        description: "An administrative relational dashboard platform mapped to automate grade submissions and attendance.",
        longDescription: "A fully functional SaaS database hub created to streamline academic metrics. It supports role-based permissions, automated transcript builds, and secure local credential checks using custom bcrypt structures.",
        status: "Pending",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600&h=400",
        tags: ["Mongoose Nodes", "Express backend", "TypeScript", "Tailwind UI"],
        githubUrl: "https://github.com/heisfabrice/appec-hub",
        features: [
          "Multi-tenant teacher and student dashboard layouts",
          "Optimized query states returning indices under 45ms",
          "Automated CSV grade imports"
        ]
      }
    ];
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(initialProjects, null, 2));
  }

  if (!fs.existsSync(FEEDBACKS_FILE)) {
    const initialFeedbacks = [
      {
        id: "feed-1",
        author: "Hirwa Christian",
        role: "Senior Project Lead at Kigali Innovators Node",
        rating: 5,
        comment: "Fabrice completed our web system transformation inside a single sprint. His attention to detail in adding clean theme transitions and optimizing navigation counts is incredible. A stellar young developer with unmatched learning capability!",
        createdAt: new Date().toISOString(),
        approved: true
      },
      {
        id: "feed-2",
        author: "Mutesi Queen",
        role: "Academy Director at Dollar.rw Academy",
        rating: 5,
        comment: "Fabrice's ability to blend educational video editing with clean financial charting software has driven massive interest to our local trading group. He makes complex setups remarkably intuitive to digest.",
        createdAt: new Date().toISOString(),
        approved: true
      }
    ];
    fs.writeFileSync(FEEDBACKS_FILE, JSON.stringify(initialFeedbacks, null, 2));
  }

  if (!fs.existsSync(MESSAGES_FILE)) {
    const initialMessages = [
      {
        id: "msg-1",
        name: "Hon. Paul Kagame Staff",
        email: "ict.advisors@presidency.gov.rw",
        company: "Government of Rwanda",
        inquiryType: "AI-Agent Structural Review",
        message: "We reviewed your software development progress log at Gatenga. Keep building and innovating; the nation relies on dedicated young developers.",
        createdAt: new Date().toISOString(),
        read: false
      }
    ];
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(initialMessages, null, 2));
  }

  // Always write or update the admins.json file with current requested credentials to ensure no outdated cache is kept.
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync('07802127041hmm', salt);
  const initialAdmins = [
    {
      username: "heisfabrice",
      passwordHash: hash
    }
  ];
  fs.writeFileSync(ADMINS_FILE, JSON.stringify(initialAdmins, null, 2));
}

initFallbackFiles();

// MONGODB ATLAS CONNECTIVITY (IF URI is available)
let isUsingMongoDB = false;
const MONGODB_URI = process.env.MONGODB_URI;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
    .then(async () => {
      console.log('Successfully connected to MongoDB Atlas');
      isUsingMongoDB = true;
      // Proactively upsert admin account in MongoDB once connected
      try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync('07802127041hmm', salt);
        // Remove legacy "admin" username if any to keep database clean
        await AdminModel.deleteMany({ username: 'admin' });
        // Ensure heisfabrice credentials exist
        await AdminModel.findOneAndUpdate(
          { username: 'heisfabrice' },
          { username: 'heisfabrice', passwordHash: hash },
          { upsert: true, new: true }
        );
        console.log('[PROMPT SEED] Admin account "heisfabrice" configured in MongoDB.');
      } catch (err: any) {
        console.warn('MongoDB Admin Seed warning:', err.message);
      }
    })
    .catch((err) => {
      console.error('Failed to bind with MongoDB Atlas, reverting to local flatfile structures:', err.message);
    });
} else {
  console.log('No MONGODB_URI environment key detected. Standard Local Flatfile Cache is utilized.');
}

// Defining Mongoose Schemas (Only declared / registered when Atlas is bound successfully)
const ProjectSchema = new mongoose.Schema({
  id: String,
  title: String,
  description: String,
  longDescription: String,
  status: String,
  completionDate: String,
  image: String,
  tags: [String],
  githubUrl: String,
  demoUrl: String,
  features: [String],
  architecture: [String]
});

const FeedbackSchema = new mongoose.Schema({
  id: String,
  author: String,
  role: String,
  rating: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now },
  approved: { type: Boolean, default: true }
});

const MessageSchema = new mongoose.Schema({
  id: String,
  name: String,
  email: String,
  company: String,
  inquiryType: String,
  message: String,
  createdAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false }
});

const AdminSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  passwordHash: String
});

const ProjectModel = (mongoose.models.Project || mongoose.model('Project', ProjectSchema)) as any;
const FeedbackModel = (mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema)) as any;
const MessageModel = (mongoose.models.Message || mongoose.model('Message', MessageSchema)) as any;
const AdminModel = (mongoose.models.Admin || mongoose.model('Admin', AdminSchema)) as any;

// JWT Middleware helper
function authenticateToken(req: any, res: any, next: any) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Session signature required.' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Session signature expired or malformed.' });
    req.user = user;
    next();
  });
}

// Helper methods to read/write flatfiles
const readFlatFile = (filePath: string): any[] => {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (e) {
    return [];
  }
};

const writeFlatFile = (filePath: string, data: any[]) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// HELPER API ROUTES
// Auth Endpoint
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Administrative username and key are required.' });
  }

  try {
    let adminRecord = null;

    if (isUsingMongoDB) {
      adminRecord = await AdminModel.findOne({ username });
    } else {
      const adminsList = readFlatFile(ADMINS_FILE);
      adminRecord = adminsList.find((x: any) => x.username === username);
    }

    if (!adminRecord) {
      return res.status(401).json({ error: 'Invalid administrator credentials.' });
    }

    const isValid = bcrypt.compareSync(password, adminRecord.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid administrator credentials.' });
    }

    const token = jwt.sign({ username: adminRecord.username }, JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, username: adminRecord.username });
  } catch (err: any) {
    res.status(500).json({ error: 'Internal secure login dispatcher error: ' + err.message });
  }
});

// Admin Account Registration Booster (Helpful for quick setups)
app.post('/api/auth/register-dev', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing credentials.' });

  const salt = bcrypt.genSaltSync(10);
  const passwordHash = bcrypt.hashSync(password, salt);

  try {
    if (isUsingMongoDB) {
      const exists = await AdminModel.findOne({ username });
      if (exists) return res.status(400).json({ error: 'Admin already declared.' });
      
      const newAdmin = new AdminModel({ username, passwordHash });
      await newAdmin.save();
    } else {
      const adminsList = readFlatFile(ADMINS_FILE);
      if (adminsList.some((x: any) => x.username === username)) {
        return res.status(400).json({ error: 'Admin already declared.' });
      }
      adminsList.push({ username, passwordHash });
      writeFlatFile(ADMINS_FILE, adminsList);
    }
    res.json({ success: 'Admin registered successfully.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Projects CRUD Enpoints
app.get('/api/projects', async (req, res) => {
  try {
    let result = [];
    if (isUsingMongoDB) {
      result = await ProjectModel.find({});
    } else {
      result = readFlatFile(PROJECTS_FILE);
    }
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', authenticateToken, async (req, res) => {
  const data = req.body;
  if (!data.title || !data.description) {
    return res.status(400).json({ error: 'Project Title and Description parameters required.' });
  }

  // Ensure robust formatting
  if (!data.id) {
    data.id = 'proj-' + Math.floor(Math.random() * 10000000);
  }
  if (!data.tags) data.tags = [];
  if (!data.features) data.features = [];

  try {
    if (isUsingMongoDB) {
      const newProj = new ProjectModel(data);
      await newProj.save();
    } else {
      const list = readFlatFile(PROJECTS_FILE);
      list.push(data);
      writeFlatFile(PROJECTS_FILE, list);
    }
    res.status(210).json({ success: true, project: data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  const updatePayload = req.body;

  try {
    if (isUsingMongoDB) {
      const updated = await ProjectModel.findOneAndUpdate({ id }, updatePayload, { new: true });
      if (!updated) return res.status(404).json({ error: 'Project not located.' });
    } else {
      const list = readFlatFile(PROJECTS_FILE);
      const idx = list.findIndex((p: any) => p.id === id);
      if (idx === -1) return res.status(404).json({ error: 'Project not located.' });
      
      list[idx] = { ...list[idx], ...updatePayload };
      writeFlatFile(PROJECTS_FILE, list);
    }
    res.json({ success: true, updated: updatePayload });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    if (isUsingMongoDB) {
      const deleted = await ProjectModel.findOneAndDelete({ id });
      if (!deleted) return res.status(404).json({ error: 'Project not found.' });
    } else {
      const list = readFlatFile(PROJECTS_FILE);
      const filtered = list.filter((p: any) => p.id !== id);
      if (filtered.length === list.length) {
        return res.status(404).json({ error: 'Project not found.' });
      }
      writeFlatFile(PROJECTS_FILE, filtered);
    }
    res.json({ success: true, deletedId: id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Feedback Submission & Approval APIs
app.get('/api/feedback', async (req, res) => {
  // Check if admin is authorized
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  let isAdmin = false;

  if (token) {
    try {
      jwt.verify(token, JWT_SECRET);
      isAdmin = true;
    } catch (e) {
      // Treat as non-admin if verification fails
    }
  }

  // Define 3 static feedbacks for public user page/view
  const staticFeedbacks = [
    {
      id: "feed-static-1",
      author: "gift dany",
      role: "Visitor",
      company: "Client Reviewer",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
      comment: "very good",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    },
    {
      id: "feed-static-2",
      author: "mucyo fabrice",
      role: "Visitor",
      company: "Client Reviewer",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      comment: "work hard to achieve more",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    },
    {
      id: "feed-static-3",
      author: "elie prince",
      role: "Visitor",
      company: "Client Reviewer",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
      comment: "nice nice",
      rating: 5,
      createdAt: new Date().toISOString(),
      approved: true
    }
  ];

  if (!isAdmin) {
    // Only return the 3 static feedbacks to the public user
    return res.json(staticFeedbacks);
  }

  try {
    let result = [];
    if (isUsingMongoDB) {
      result = await FeedbackModel.find({});
    } else {
      result = readFlatFile(FEEDBACKS_FILE);
    }
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/feedback', async (req, res) => {
  const { author, role, rating, comment } = req.body;
  if (!author || !comment) {
    return res.status(400).json({ error: 'Author identity and comment payloads are required.' });
  }

  const feedbackData = {
    id: 'fdb-' + Math.floor(Math.random() * 10000000),
    author,
    role: role || 'Visitor / Guest',
    rating: Number(rating) || 5,
    comment,
    createdAt: new Date().toISOString(),
    approved: true // Default approved for easy display in portfolio
  };

  try {
    if (isUsingMongoDB) {
      const newFeedback = new FeedbackModel(feedbackData);
      await newFeedback.save();
    } else {
      const list = readFlatFile(FEEDBACKS_FILE);
      list.push(feedbackData);
      writeFlatFile(FEEDBACKS_FILE, list);
    }
    res.status(201).json({ success: true, feedback: feedbackData });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/feedback/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    if (isUsingMongoDB) {
      await FeedbackModel.findOneAndDelete({ id });
    } else {
      const list = readFlatFile(FEEDBACKS_FILE);
      const filtered = list.filter((f: any) => f.id !== id);
      writeFlatFile(FEEDBACKS_FILE, filtered);
    }
    res.json({ success: true, deletedId: id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Contact Messages Endpoints
app.get('/api/messages', authenticateToken, async (req, res) => {
  try {
    let result = [];
    if (isUsingMongoDB) {
      result = await MessageModel.find({}).sort({ createdAt: -1 });
    } else {
      result = readFlatFile(MESSAGES_FILE).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/messages', async (req, res) => {
  const { name, email, company, inquiryType, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, Email, and message endpoints are strictly mandatory.' });
  }

  const msgData = {
    id: 'msg-' + Math.floor(Math.random() * 10000000),
    name,
    email,
    company: company || '',
    inquiryType: inquiryType || 'General Engineering Inquiry',
    message,
    createdAt: new Date().toISOString(),
    read: false
  };

  try {
    if (isUsingMongoDB) {
      const newMsg = new MessageModel(msgData);
      await newMsg.save();
    } else {
      const list = readFlatFile(MESSAGES_FILE);
      list.push(msgData);
      writeFlatFile(MESSAGES_FILE, list);
    }

    // In a live server this can trigger a real Nodemailer instance, let's log the packet here!
    console.log(`[SECURE MAIL SENT TO ${email}]: `, msgData);

    res.status(201).json({ success: true, reference: msgData.id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/messages/:id/read', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    if (isUsingMongoDB) {
      await MessageModel.findOneAndUpdate({ id }, { read: true });
    } else {
      const list = readFlatFile(MESSAGES_FILE);
      const idx = list.findIndex((m: any) => m.id === id);
      if (idx !== -1) {
        list[idx].read = true;
        writeFlatFile(MESSAGES_FILE, list);
      }
    }
    res.json({ success: true, readId: id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Admin consolidated stats
app.get('/api/stats', authenticateToken, async (req, res) => {
  try {
    let projs = [];
    let feedbacks = [];
    let msgs = [];

    if (isUsingMongoDB) {
      projs = await ProjectModel.find({});
      feedbacks = await FeedbackModel.find({});
      msgs = await MessageModel.find({});
    } else {
      projs = readFlatFile(PROJECTS_FILE);
      feedbacks = readFlatFile(FEEDBACKS_FILE);
      msgs = readFlatFile(MESSAGES_FILE);
    }

    const totalProjects = projs.length;
    const completedProjects = projs.filter((p: any) => p.status === 'Completed').length;
    const pendingProjects = projs.filter((p: any) => p.status === 'Pending').length;
    const feedbackCount = feedbacks.length;
    const messagesCount = msgs.length;

    res.json({
      totalProjects,
      completedProjects,
      pendingProjects,
      feedbackCount,
      messagesCount
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// SYSTEM HEALTH PROBE / API SANITY CHECK
app.get('/api/health', (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    nodeMode: isUsingMongoDB ? "MONGODB_ATLAS" : "LOCAL_FLAT_CACHE",
    activePort: PORT
  });
});

// VITE SERVER OR PRODUCTION STATIC SERVING LAYER
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode (Inject Vite middleware directly)
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode (Serve the bundled static output)
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\x1b[32m[SERVER RUNNING]\x1b[0m Listening securely at http://0.0.0.0:${PORT}`);
  });
}

startServer();
