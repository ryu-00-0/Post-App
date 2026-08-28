import prisma from '../../../lib/prisma';

export default async function handle(req, res) {
  if (req.method !== 'POST' && req.method !== 'PUT' && req.method !== 'PATCH') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { id } = req.query;
  if (!id) {
    return res.status(400).json({ message: 'Comment ID is required' });
  }

  try {
    const { published, content } = req.body;
    const updateData = {};
    if (typeof published !== 'undefined') updateData.published = Boolean(published);
    if (typeof content !== 'undefined') updateData.content = String(content);

    const result = await prisma.comment.update({
      where: {
        id: String(id),
      },
      data: updateData,
    });
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error updating comment:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
}