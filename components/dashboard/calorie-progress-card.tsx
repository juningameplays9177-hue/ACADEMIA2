"use client";

import { useState } from "react";
import { Flame, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type CalorieProgressCardProps = {
  dailyLimit: number;
  initialCalories: number;
};

const foodOptions = [
  { id: "banana", name: "Banana", calories: 89, portion: "1 unidade" },
  { id: "ovo", name: "Ovo cozido", calories: 78, portion: "1 unidade" },
  { id: "frango", name: "Frango grelhado", calories: 165, portion: "100 g" },
  { id: "arroz", name: "Arroz integral", calories: 124, portion: "100 g" },
  { id: "aveia", name: "Aveia", calories: 117, portion: "30 g" },
  { id: "batata-doce", name: "Batata-doce", calories: 86, portion: "100 g" },
  { id: "whey", name: "Whey protein", calories: 120, portion: "1 scoop" },
  { id: "iogurte", name: "Iogurte natural", calories: 98, portion: "170 g" },
];

export function CalorieProgressCard({
  dailyLimit,
  initialCalories,
}: CalorieProgressCardProps) {
  const [consumed, setConsumed] = useState(initialCalories);
  const [selectedFoodId, setSelectedFoodId] = useState(foodOptions[0].id);
  const [quantity, setQuantity] = useState("1");

  const remaining = dailyLimit - consumed;
  const isNearLimit = consumed >= dailyLimit * 0.8 && consumed <= dailyLimit;
  const isOverLimit = consumed > dailyLimit;
  const selectedFood =
    foodOptions.find((food) => food.id === selectedFoodId) ?? foodOptions[0];

  const progressClass = isOverLimit
    ? "bg-danger"
    : isNearLimit
      ? "bg-warning"
      : "bg-primary";

  function handleAddCalories() {
    const servings = Number(quantity);
    const value = selectedFood.calories * servings;

    if (!Number.isFinite(servings) || servings <= 0 || !Number.isFinite(value) || value <= 0) {
      return;
    }

    setConsumed((current) => current + value);
    setQuantity("1");
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-primary/10 p-3 text-primary-400">
          <Flame className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm text-muted">Calorias do dia</p>
          <h3 className="text-xl font-semibold text-white">Controle em tempo real</h3>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Consumido</p>
            <p className="mt-1 text-3xl font-semibold text-white">{consumed} kcal</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted">Limite diário</p>
            <p className="mt-1 text-lg font-medium text-slate-200">{dailyLimit} kcal</p>
          </div>
        </div>

        <div className="h-4 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressClass}`}
            style={{ width: `${Math.min((consumed / dailyLimit) * 100, 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-300">
            {consumed} / {dailyLimit} kcal
          </span>
          <span className={`${remaining < 0 ? "text-danger" : "text-primary-400"}`}>
            {remaining >= 0 ? `${remaining} kcal restantes` : `${Math.abs(remaining)} kcal acima`}
          </span>
        </div>

        {isOverLimit ? (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
            Limite de calorias ultrapassado.
          </div>
        ) : isNearLimit ? (
          <div className="rounded-2xl border border-warning/30 bg-warning/10 px-4 py-3 text-sm text-warning">
            Você está próximo do limite diário.
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <select
          value={selectedFoodId}
          onChange={(event) => setSelectedFoodId(event.target.value)}
          className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground outline-none transition focus:border-primary/70 focus:ring-2 focus:ring-primary/25"
        >
          {foodOptions.map((food) => (
            <option key={food.id} value={food.id} className="bg-surface-900 text-white">
              {food.name} • {food.calories} kcal ({food.portion})
            </option>
          ))}
        </select>
        <Input
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          placeholder="Quantidade"
          inputMode="numeric"
          className="sm:max-w-[140px]"
        />
        <Button className="gap-2" onClick={handleAddCalories}>
          <Plus className="h-4 w-4" />
          Adicionar alimento
        </Button>
      </div>

    </Card>
  );
}
