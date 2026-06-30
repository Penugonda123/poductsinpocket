"use client";

import { Bot, Send, X } from "lucide-react";
import { FormEvent, useState } from "react";

type Message = {
  role: "user" | "bot";
  text: string;
};

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi! Ask me about products, orders, refunds, or delivery." }
  ]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = String(form.get("message") ?? "").trim();
    if (!message) return;
    setMessages((current) => [...current, { role: "user", text: message }]);
    event.currentTarget.reset();
    const response = await fetch("/api/chatbot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    }).then((res) => res.json()).catch(() => ({ reply: "Support is available by phone and email." }));
    setMessages((current) => [...current, { role: "bot", text: response.reply }]);
  }

  return (
    <div className="fixed bottom-4 right-4 z-[70]">
      {open ? (
        <div className="surface w-[calc(100vw-2rem)] max-w-sm rounded-md border shadow-soft">
          <div className="flex items-center justify-between border-b p-4" style={{ borderColor: "var(--border)" }}>
            <p className="flex items-center gap-2 font-black"><Bot className="h-5 w-5 text-leaf-700 dark:text-leaf-300" /> Chatbot Support</p>
            <button type="button" className="focus-ring rounded-md p-1" onClick={() => setOpen(false)} aria-label="Close chatbot"><X className="h-4 w-4" /></button>
          </div>
          <div className="max-h-80 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <p key={index} className={`rounded-md px-3 py-2 text-sm ${message.role === "bot" ? "bg-leaf-50 text-ink dark:bg-leaf-900 dark:text-white" : "ml-auto bg-leaf-700 text-white"}`}>
                {message.text}
              </p>
            ))}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t p-3" style={{ borderColor: "var(--border)" }}>
            <input name="message" placeholder="Type your question..." className="focus-ring min-w-0 flex-1 rounded-md border bg-transparent px-3 py-2 text-sm" style={{ borderColor: "var(--border)" }} />
            <button type="submit" className="btn-primary px-3 py-2"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      ) : (
        <button type="button" className="btn-primary rounded-full px-4 shadow-soft" onClick={() => setOpen(true)}>
          <Bot className="h-5 w-5" />
          Chat
        </button>
      )}
    </div>
  );
}
