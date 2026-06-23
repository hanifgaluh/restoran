import { useEffect, useRef, useState } from 'react';
import { api } from '../services/api.js';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([
    { from: 'bot', text: 'Halo! Saya bisa bantu info menu, jam buka, lokasi, dan reservasi.' },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const conversationEndRef = useRef(null);

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [conversation, isLoading, isOpen]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setConversation((items) => [...items, { from: 'user', text: userMessage }]);
    setMessage('');
    setIsLoading(true);

    try {
      const data = await api.sendChatMessage(userMessage);
      setConversation((items) => [...items, { from: 'bot', text: data.reply }]);
    } catch (error) {
      setConversation((items) => [
        ...items,
        {
          from: 'error',
          text: error.message || 'Chatbot sedang tidak tersedia. Silakan coba lagi nanti.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5">
      {isOpen && (
        <section className="mb-3 flex h-[min(34rem,calc(100vh-7rem))] w-[min(23rem,calc(100vw-2rem))] flex-col rounded-lg border border-orange-100 bg-white shadow-xl">
          <div className="border-b border-orange-100 p-4">
            <h2 className="font-bold text-primary">Asisten Restoran</h2>
            <p className="text-xs text-gray-500">Tanya menu, jam buka, lokasi, atau reservasi.</p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {conversation.map((item, index) => (
              <div
                key={`${item.from}-${index}`}
                className={`rounded-lg px-3 py-2 leading-relaxed ${
                  item.from === 'user'
                    ? 'ml-8 bg-primary text-white'
                    : item.from === 'error'
                      ? 'mr-8 bg-red-50 text-red-700'
                      : 'mr-8 bg-orange-50 text-gray-700'
                }`}
              >
                {item.text}
              </div>
            ))}
            {isLoading && <p className="text-xs text-gray-500">Asisten sedang mengetik...</p>}
            <div ref={conversationEndRef} />
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-orange-100 p-3">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={isLoading}
              maxLength={500}
              className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none"
              placeholder="Tanya tentang restoran..."
            />
            <button
              disabled={isLoading || !message.trim()}
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? '...' : 'Kirim'}
            </button>
          </form>
        </section>
      )}
      <button
        onClick={() => setIsOpen((value) => !value)}
        className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-orange-800"
      >
        Chat
      </button>
    </div>
  );
}
