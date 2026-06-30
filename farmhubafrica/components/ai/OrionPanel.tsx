"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, SendHorizonal } from "lucide-react";

export function OrionPanel() {
  const [messages, setMessages] = useState([{ role: "assistant", content: "Orion AI is ready to support your farm operations." }]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((current) => [...current, userMessage]);
    setInput("");

    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ farmId: "demo-farm", message: input }),
    });

    const payload = await response.json();
    setMessages((current) => [...current, { role: "assistant", content: payload.data?.reply ?? "Orion AI is analyzing your request." }]);
  };

  return (
    <div className="rounded-[2rem] border border-cyan-400/20 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-cyan-400/10 p-3 text-cyan-300"><Brain size={18} /></div>
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Orion AI</p>
          <h3 className="text-xl font-semibold">Farm-aware assistant</h3>
        </div>
      </div>
      <div className="mt-4 space-y-3 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-4">
        {messages.map((message, index) => (
          <motion.div key={`${message.role}-${index}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`rounded-2xl px-4 py-3 text-sm ${message.role === "assistant" ? "bg-cyan-400/10 text-cyan-100" : "bg-white/10 text-slate-200"}`}>
            {message.content}
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Orion AI about your herd..." className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-3 text-sm outline-none" />
        <button onClick={sendMessage} className="rounded-2xl bg-cyan-400 p-3 text-slate-950"><SendHorizonal size={16} /></button>
      </div>
    </div>
  );
}
