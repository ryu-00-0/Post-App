import prisma from '../../../lib/prisma';

export default async function handle(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { comment, postId, published = false } = req.body;
    if (!comment) {
      return res.status(400).json({ message: 'Comment content is required' });
    }

    const result = await prisma.comment.create({
      data: {
        content: String(comment),
        postId: postId ? String(postId) : null,
        published: Boolean(published),
      },
    });
    return res.status(201).json(result);
  } catch (error) {
    console.error('Error creating comment:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
}