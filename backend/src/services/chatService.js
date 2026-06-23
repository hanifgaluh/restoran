import { generateRestaurantReply } from './geminiService.js';

const MAX_MESSAGE_LENGTH = 500;

export function validateChatMessage(message) {
  if (typeof message !== 'string') {
    return {
      isValid: false,
      message: 'Pesan harus berupa teks',
      error: 'Invalid message',
    };
  }

  if (!message.trim()) {
    return {
      isValid: false,
      message: 'Pesan tidak boleh kosong',
      error: 'Invalid message',
    };
  }

  if (message.trim().length > MAX_MESSAGE_LENGTH) {
    return {
      isValid: false,
      message: `Pesan maksimal ${MAX_MESSAGE_LENGTH} karakter`,
      error: 'Message too long',
    };
  }

  return {
    isValid: true,
    value: message.trim(),
  };
}

export async function getChatReply(message) {
  return generateRestaurantReply(message);
}
