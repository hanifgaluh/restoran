import { getChatReply, validateChatMessage } from '../services/chatService.js';

export async function reply(req, res, next) {
  try {
    const { message } = req.body;
    const validation = validateChatMessage(message);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
        error: validation.error,
      });
    }

    const replyText = await getChatReply(validation.value);

    return res.json({
      success: true,
      message: 'Chatbot berhasil membalas pesan',
      data: {
        reply: replyText,
      },
    });
  } catch (error) {
    if (error.details === 'Missing GEMINI_API_KEY') {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: 'Gemini API key belum dikonfigurasi',
        error: 'Missing GEMINI_API_KEY',
      });
    }

    if (error.details === 'Gemini API error' || error.details === 'Request timeout' || error.details === 'Empty Gemini response') {
      return res.status(error.statusCode || 502).json({
        success: false,
        message: 'Chatbot sedang tidak tersedia. Silakan coba lagi nanti.',
        error: error.details,
      });
    }

    return next(error);
  }
}
