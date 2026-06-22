import { getChatReply } from '../services/chatService.js';

export async function reply(req, res, next) {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Pesan tidak boleh kosong',
        error: 'message wajib diisi',
      });
    }

    const replyText = await getChatReply(message);

    return res.json({
      success: true,
      message: 'Balasan chatbot berhasil dibuat',
      data: {
        reply: replyText,
      },
    });
  } catch (error) {
    return next(error);
  }
}
