// index.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import admin from 'firebase-admin';
import { createRequire } from 'node:module';

// import campaignRoutes from './routes/campaigns.js';
// import leadRoutes from './routes/leads.js';

dotenv.config();

const require = createRequire(import.meta.url);
const serviceAccount = require('./dashboard-67e48-firebase-adminsdk-fbsvc-d336d7b0fb.json');

const app = express();
const PORT = process.env.PORT || 3000;

// Firebase Admin SDK Init
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

app.use(cors());
app.use(express.json());

// Routes
// app.use('/api/campaigns', campaignRoutes);
// app.use('/api/leads', leadRoutes);

app.get('/', (req, res) => {
  res.send('✅ Express backend running with Firebase Admin!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server started on http://localhost:${PORT}`);
});

export const db = admin.firestore();
