"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

const replies = [
  "I’m Retzone’s virtual strategist. Ask about commerce stacks, retail tech, or digital transformation.",
  "We design marketplaces, POS ecosystems, and AI-assisted analytics tuned for African enterprises.",
  "Book a consultation to map your roadmap — from discovery to launch-ready architecture.",
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "bot"; text: string }[]
  >([{ role: "bot", text: replies[0] }]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTimeout(() => {
      const r = replies[Math.floor(Math.random() * replies.length)];
      setMessages((m) => [...m, { role: "bot", text: r }]);
    }, 500);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-electric-bright text-white shadow-2xl shadow-electric/40 md:bottom-8 md:right-8"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Open virtual assistant"
      >
        <Sparkles className="h-6 w-6" />
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-24 right-4 z-[60] flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-matte/95 shadow-2xl backdrop-blur-xl md:right-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-electric" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Retzone Virtual Assistant
                  </p>
                  <p className="text-xs text-muted">AI-guided enterprise triage</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-muted hover:bg-white/5 hover:text-foreground"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-72 space-y-3 overflow-y-auto px-4 py-3 text-sm">
              {messages.map((m, i) => (
                <div
                  key={`${i}-${m.text.slice(0, 12)}`}
                  className={
                    m.role === "user"
                      ? "ml-6 rounded-xl bg-electric/15 px-3 py-2 text-foreground"
                      : "mr-6 rounded-xl bg-white/5 px-3 py-2 text-muted"
                  }
                >
                  {m.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <div className="flex gap-2 border-t border-white/10 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about solutions…"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted focus:border-electric/40"
              />
              <button
                type="button"
                onClick={send}
                className="rounded-xl bg-electric px-3 py-2 text-white hover:bg-electric-bright"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
