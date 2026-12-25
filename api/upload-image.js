import { put } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { dataUrl, index = 0 } = req.body || {};
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      return res.status(400).json({ error: 'Dữ liệu ảnh không hợp lệ' });
    }

    const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: 'Định dạng base64 không hợp lệ' });
    }

    const contentType = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');

    // Keep individual images under 3MB
    if (buffer.length > 3 * 1024 * 1024) {
      return res.status(413).json({ error: 'Ảnh quá lớn (tối đa 3MB)' });
    }

    const ext = contentType.includes('png')
      ? 'png'
      : contentType.includes('webp')
      ? 'webp'
      : 'jpg';

    const safeIdx = Number.isInteger(Number(index)) ? Number(index) : 0;
    const blob = await put(`gifts/photos/photo-${safeIdx}.${ext}`, buffer, {
      access: 'public',
      contentType,
      addRandomSuffix: true
    });

    return res.status(200).json({ url: blob.url });
  } catch (err) {
    console.error('upload-image error:', err);
    return res.status(500).json({ error: 'Không thể tải ảnh lên Cloud' });
  }
}
