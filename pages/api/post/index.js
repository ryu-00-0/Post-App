import prisma from '../../../lib/prisma';

export default async function handle(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { title, content, published = false } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const result = await prisma.post.create({
      data: {
        title: String(title),
        content: content ? String(content) : '',
        published: Boolean(published),
      },
    });
    return res.status(201).json(result);
  } catch (error) {
    console.error('Error creating post:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
}