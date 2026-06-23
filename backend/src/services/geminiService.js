import { GoogleGenAI } from '@google/genai';
import { env } from '../config/env.js';
import { getMenus } from './menuService.js';
import { getRestaurantInfo } from './restaurantInfoService.js';

const CHAT_TIMEOUT_MS = 15000;

function formatCurrency(value) {
  return `Rp${Number(value).toLocaleString('id-ID')}`;
}

function buildRestaurantContext(info, menus) {
  const menuLines = menus
    .map((menu) => {
      const availability = menu.is_available ? 'tersedia' : 'tidak tersedia';
      return `- ${menu.name} (${menu.category}): ${formatCurrency(menu.price)}. ${menu.description}. Status: ${availability}.`;
    })
    .join('\n');

  return `
Nama restoran: ${info.name}
Deskripsi: ${info.description}
Alamat: ${info.address}
Telepon/WhatsApp: ${info.phone}
Email: ${info.email}
Jam operasional: ${info.opening_hours}
Instagram: ${info.instagram}
Maps URL: ${info.maps_url}

Daftar menu:
${menuLines}
`.trim();
}

function buildPrompt(message, context) {
  return `
Anda adalah asisten virtual restoran.

Aturan jawaban:
- Jawab dalam Bahasa Indonesia.
- Jawab singkat, jelas, dan ramah.
- Jawab hanya berdasarkan konteks restoran di bawah.
- Jangan mengarang informasi yang tidak tersedia.
- Jika informasi tidak tersedia, katakan bahwa informasi tersebut belum tersedia.
- Jika pertanyaan di luar konteks restoran, tolak dengan sopan dan arahkan ke informasi menu, reservasi, jam buka, lokasi, atau kontak.
- Bantu user untuk melihat menu, menanyakan harga menu, jam buka, lokasi, kontak, dan cara reservasi.

Konteks restoran:
${context}

Pertanyaan user:
${message}
`.trim();
}

function normalizeGeminiError(error) {
  if (error.details === 'Request timeout' || error.name === 'AbortError' || error.name === 'TimeoutError') {
    return 'Request timeout';
  }

  return 'Gemini API error';
}

function withTimeout(promise) {
  let timeoutId;
  const timeoutPromise = new Promise((resolve, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error('Request timeout');
      error.details = 'Request timeout';
      reject(error);
    }, CHAT_TIMEOUT_MS);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timeoutId));
}

export async function generateRestaurantReply(message) {
  if (!env.geminiApiKey) {
    const error = new Error('Gemini API key belum dikonfigurasi');
    error.statusCode = 500;
    error.details = 'Missing GEMINI_API_KEY';
    throw error;
  }

  const [info, menus] = await Promise.all([getRestaurantInfo(), getMenus()]);
  const context = buildRestaurantContext(info, menus);
  const prompt = buildPrompt(message, context);
  const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

  try {
    const response = await withTimeout(
      ai.models.generateContent({
        model: env.geminiModel,
        contents: prompt,
      }),
    );

    const reply = response.text?.trim();

    if (!reply) {
      const error = new Error('Response Gemini kosong');
      error.statusCode = 502;
      error.details = 'Empty Gemini response';
      throw error;
    }

    return reply;
  } catch (error) {
    if (error.details === 'Empty Gemini response') {
      throw error;
    }

    const serviceError = new Error('Chatbot sedang tidak tersedia. Silakan coba lagi nanti.');
    serviceError.statusCode = 502;
    serviceError.details = normalizeGeminiError(error);
    throw serviceError;
  }
}
