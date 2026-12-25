import { put, list } from '@vercel/blob';
import crypto from 'crypto';

function sanitizeId(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '')
    .slice(0, 32);
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const id = sanitizeId(req.query?.id);
      if (!id) {
        return res.status(400).json({ error: 'Thiếu mã hộp quà' });
      }

      const pathname = `gifts/configs/${id}.json`;
      const { blobs } = await list({ prefix: pathname, limit: 5 });
      const exact = blobs.find((b) => b.pathname === pathname);
      if (!exact) {
        return res.status(404).json({ error: 'Không tìm thấy hộp quà này' });
      }

      const resp = await fetch(exact.url);
      if (!resp.ok) {
        return res.status(404).json({ error: 'Không tải được dữ liệu hộp quà' });
      }
      const data = await resp.json();
      res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=120');
      return res.status(200).json(data);
    } catch (err) {
      console.error('GET /api/gift error:', err);
      return res.status(500).json({ error: 'Lỗi tải hộp quà từ Cloud' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = req.body || {};
      if (!Array.isArray(body.photos) || body.photos.length !== 8) {
        return res.status(400).json({ error: 'Cần đủ 8 tấm ảnh' });
      }

      const id = `noel-${crypto.randomBytes(4).toString('hex')}`;
      const payload = {
        id,
        createdAt: new Date().toISOString(),
        introTitle: String(body.introTitle || 'Ối, ảnh của em\nbay mất rồi!').slice(0, 120),
        introSubtitle: String(
          body.introSubtitle ||
            'Ông già Noel lỡ tay làm rơi hết. Em lái xe tuần lộc nhặt lại giùm ổng nha.'
        ).slice(0, 300),
        photos: body.photos.map((p) => ({
          image: String(p?.image || ''),
          caption: String(p?.caption || '').slice(0, 160)
        })),
        hangingPhotos: Array.isArray(body.hangingPhotos)
          ? body.hangingPhotos.slice(0, 14).map((u) => String(u || ''))
          : [],
        letterTitle: String(body.letterTitle || 'Gửi em, mùa Noel này').slice(0, 120),
        letterStamp: typeof body.letterStamp === 'string' ? body.letterStamp : '',
        letterBody: String(body.letterBody || '').slice(0, 3000),
        letterSignature: String(body.letterSignature || '').slice(0, 160)
      };

      const blob = await put(`gifts/configs/${id}.json`, JSON.stringify(payload), {
        access: 'public',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: true
      });

      return res.status(200).json({
        id,
        blobUrl: blob.url
      });
    } catch (err) {
      console.error('POST /api/gift error:', err);
      return res.status(500).json({ error: 'Không thể lưu hộp quà lên Cloud' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
