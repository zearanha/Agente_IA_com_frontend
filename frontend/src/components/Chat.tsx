import { useState } from "react";
import { sendMessage } from "../services/api";
import "./index.css";

type Message = {
    from: 'user' | 'ai';
    text: string;
}

export function Chat() {
    const [ messages, setMessages ] = useState<Message[]>([]);
    const [ input, setInput ] = useState('');
    const [ loading, setLoading ] = useState(false);

    async function handleSend() {
        if (!input.trim()) return;

        const userMessage: Message = { from: "user", text: input };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const reply = await sendMessage(input);

            const aiMessage: Message = { from: "ai", text: reply };
            setMessages((prev) => [...prev, aiMessage]);
        } catch {
            setMessages((prev) => [
                ...prev,
                { from: "ai", text: "Erro ao responder"}
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
         <div className="chat-container">
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.from}`}>
            {msg.text}
          </div>
        ))}

        {loading && <div className="message ai">Digitando...</div>}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua mensagem..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Enviar</button>
      </div>
    </div>
  );
}