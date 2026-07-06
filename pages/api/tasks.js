import clientPromise from '../../lib/mongodb';

const getUserId = (req) => {
  if (req.query?.userId) {
    return req.query.userId;
  }

  if (req.body?.userId) {
    return req.body.userId;
  }

  return null;
};

export default async function handler(req, res) {
  const userId = getUserId(req);

  if (!userId) {
    return res.status(401).json({ error: 'User not authenticated.' });
  }

  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB || 'todo');
    const tasksCollection = db.collection('tasks');

    if (req.method === 'GET') {
      const record = await tasksCollection.findOne({ userId });
      return res.status(200).json({ tasks: record?.tasks || [] });
    }

    if (req.method === 'PUT') {
      const { tasks = [] } = req.body || {};

      await tasksCollection.updateOne(
        { userId },
        {
          $set: {
            userId,
            tasks,
            updatedAt: new Date()
          }
        },
        { upsert: true }
      );

      return res.status(200).json({ tasks });
    }

    if (req.method === 'POST') {
      const { task } = req.body || {};

      if (!task?.text) {
        return res.status(400).json({ error: 'Task text is required.' });
      }

      const record = await tasksCollection.findOne({ userId });
      const currentTasks = record?.tasks || [];
      const newTask = {
        id: task.id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        text: task.text.trim(),
        completed: Boolean(task.completed)
      };

      const nextTasks = [newTask, ...currentTasks];

      await tasksCollection.updateOne(
        { userId },
        {
          $set: {
            userId,
            tasks: nextTasks,
            updatedAt: new Date()
          }
        },
        { upsert: true }
      );

      return res.status(201).json({ tasks: nextTasks });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Unable to save tasks right now.' });
  }
}
