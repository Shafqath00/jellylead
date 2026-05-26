// middlewares/verifyApiKey.js
import db from '../firebase.js';

const verifyApiKey = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) return res.status(401).json({ error: 'API key required' });

  try {
    const snapshot = await db.collection('apiKeys')
      .where('key', '==', apiKey)
      .where('isRevoked', '==', false)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return res.status(403).json({ error: 'Invalid or revoked API key' });
    }

    req.campaignId = snapshot.docs[0].data().campaignId;
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error verifying API key' });
  }
};

export default verifyApiKey;
