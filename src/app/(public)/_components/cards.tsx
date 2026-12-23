
"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductCard() {
  const [quantity, setQuantity] = useState(1);

  const price = 249.9;

  function addToCart() {
    console.log("Produto adicionado:", {
      product: "Headphone Wireless Pro",
      quantity,
      total: price * quantity,
    });
  }

  return (
    <div className="flex w-full flex-col rounded-2xl border border-zinc-200 bg-white my-15 shadow-sm">
      <div className="relative h-56 w-full bg-zinc-100">
        <Image
          src="/headphone.jpg"
          alt="Headphone Wireless Pro"
          fill
          className="object-contain p-5"
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <span className="text-xs font-medium text-green-600">
            Em estoque
          </span>

          <h2 className="mt-1 text-lg font-semibold text-zinc-900">
            Headphone Wireless Pro
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Áudio de alta qualidade e bateria de longa duração.
          </p>
        </div>

        <p className="text-2xl font-bold text-zinc-900">
          {price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-zinc-600">Quantidade</span>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setQuantity((q) => Math.max(1, q - 1))
              }
              className="rounded-lg border px-3 py-1 hover:bg-zinc-100"
              aria-label="Diminuir quantidade"
            >
              -
            </button>

            <span className="min-w-5 text-center font-medium">
              {quantity}
            </span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="rounded-lg border px-3 py-1 hover:bg-zinc-100"
              aria-label="Aumentar quantidade"
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={addToCart}
          className="w-full rounded-xl bg-zinc-900 px-4 py-3 font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </div>

  );
}
