"use client";

import { useState } from "react";
import { BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type AiAssistantCardProps = {
  endpoint: "/api/ai/diet" | "/api/ai/workout";
  title: string;
  placeholder: string;
};

export function AiAssistantCard({
  endpoint,
  title,
  placeholder,
}: AiAssistantCardProps) {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!prompt) return;

    setLoading(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const payload = await response.json();
      setResult(payload.content ?? "Nenhuma sugestão gerada.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
          <BrainCircuit className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-muted">FitPrime AI</p>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      </div>

      <Input
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder={placeholder}
      />
      <Button onClick={handleGenerate} disabled={loading}>
        {loading ? "Gerando..." : "Gerar com IA"}
      </Button>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
        {result || "Digite um contexto para receber uma sugestão assistida por IA."}
      </div>
    </Card>
  );
}
