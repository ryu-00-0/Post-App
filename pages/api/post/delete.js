import prisma from '../../../lib/prisma';

export default async function handle(req, res) {
  if (req.method !== 'DELETE' && req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ message: 'Post ID is required' });
  }

  try {
    // Delete any dependent comments first to avoid foreign key constraints in MySQL
    await prisma.comment.deleteMany({
      where: {
        postId: String(id),
      },
    });

    const result = await prisma.post.delete({
      where: {
        id: String(id),
      },
    });
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error deleting post:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
}