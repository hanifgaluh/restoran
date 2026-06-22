import { useState } from 'react';
import { api } from '../services/api.js';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([
    { from: 'bot', text: 'Halo! Saya bisa bantu info menu, jam buka, lokasi, dan reservasi.' },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!message.trim()) return;

    const userMessage = message.trim();
    setConversation((items) => [...items, { from: 'user', text: userMessage }]);
    setMessage('');
    setIsLoading(true);

    try {
      const data = await api.sendChatMessage(userMessage);
      setConversation((items) => [...items, { from: 'bot', text: data.reply }]);
    } catch (error) {
      setConversation((items) => [...items, { from: 'bot', text: error.message }]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen && (
        <section className="mb-3 w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-orange-100 bg-white shadow-xl">
          <div className="border-b border-orange-100 p-4">
            <h2 className="font-bold text-primary">Asisten Restoran</h2>
            <p className="text-xs text-gray-500">Response dummy untuk tahap awal.</p>
          </div>
          <div className="max-h-72 space-y-3 overflow-y-auto p-4 text-sm">
            {conversation.map((item, index) => (
              <div
                key={`${item.from}-${index}`}
                className={`rounded-lg px-3 py-2 ${
                  item.from === 'user' ? 'ml-8 bg-primary text-white' : 'mr-8 bg-orange-50 text-gray-700'
                }`}
              >
                {item.text}
              </div>
            ))}
            {isLoading && <p className="text-xs text-gray-500">Asisten sedang mengetik...</p>}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-orange-100 p-3">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none"
              placeholder="Tanya tentang restoran..."
            />
            <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-orange-800">
              Kirim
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
