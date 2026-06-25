import clientPromise from '../../lib/mongodb';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'todo');
    const users = db.collection('users');

    const user = await users.findOne({
      email: email.toLowerCase()
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    return res.status(200).json({
      id: user._id.toString(),
      name: user.name,
      email: user.email
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Unable to login at this time.' });
  }
}
