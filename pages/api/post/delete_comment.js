import prisma from '../../../lib/prisma';

export default async function handle(req, res) {
  if (req.method !== 'DELETE' && req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ message: 'Comment ID is required' });
  }

  try {
    const result = await prisma.comment.delete({
      where: {
        id: String(id),
      },
    });
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error deleting comment:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
}