"use client";

import { FormEvent, useState } from "react";
import { MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const defaultMessages = [
  { sender: "Sistema", content: "Canal de comunicação iniciado." },
  { sender: "Aluno", content: "Professor, consegui completar o treino B hoje." },
];

export function ChatPanel() {
  const [messages, setMessages] = useState(defaultMessages);
  const [content, setContent] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!content) return;

    const nextMessage = { sender: "Você", content };
    setMessages((current) => [...current, nextMessage]);
    setContent("");

    await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        room: "coach-main",
        sender: "Você",
        content,
      }),
    });
  }

  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
          <MessageSquareText className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Tempo real</p>
          <h3 className="text-lg font-semibold text-white">Canal operacional</h3>
        </div>
      </div>

      <div className="space-y-3 rounded-3xl border border-white/10 bg-black/20 p-4">
        {messages.map((message, index) => (
          <div key={`${message.sender}-${index}`} className="rounded-2xl bg-white/5 p-3">
            <p className="text-xs uppercase tracking-[0.18em] text-primary-400">{message.sender}</p>
            <p className="mt-2 text-sm text-slate-200">{message.content}</p>
          </div>
        ))}
      </div>

      <form className="flex gap-3" onSubmit={handleSubmit}>
        <Input
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Escreva uma mensagem"
        />
        <Button type="submit">Enviar</Button>
      </form>
    </Card>
  );
}
