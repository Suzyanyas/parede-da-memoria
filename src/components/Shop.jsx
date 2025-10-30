import React from "react";

// Importar imagens do banner e produtos
import banner from "../assets/banner.png";
import prato1 from "../assets/prato1.png";
import prato2 from "../assets/prato2.png";
import prato3 from "../assets/prato3.png";
import prato4 from "../assets/prato4.png";
import prato5 from "../assets/prato5.png";
import prato6 from "../assets/prato6.png";
import prato7 from "../assets/prato7.png";
import copo1 from "../assets/copo1.png";
import copo2 from "../assets/copo2.png";

export default function Shop() {
  const menu = ["Decorativos", "Canecas", "Vidros e louças", "Personalizáveis"];

  const products = [
    { id: 1, title: "Prato decorativo - UFO", src: prato1, category: "Decorativos", price: "R$ 85" },
    { id: 2, title: "Prato azul - Peixinhos", src: prato2, category: "Vidros e louças", price: "R$ 78" },
    { id: 3, title: "Prato com frase", src: prato3, category: "Decorativos", price: "R$ 95" },
    { id: 4, title: "Prato branco - ilustração", src: prato4, category: "Decorativos", price: "R$ 90" },
    { id: 5, title: "Prato listrado - coração", src: prato5, category: "Decorativos", price: "R$ 92" },
    { id: 6, title: "Prato listrado - coração 2", src: prato6, category: "Decorativos", price: "R$ 88" },
    { id: 7, title: "Copo com gatos", src: copo1, category: "Vidros e louças", price: "R$ 40" },
    { id: 8, title: "Copo cerveja - script", src: copo2, category: "Vidros e louças", price: "R$ 42" },
    { id: 9, title: "Prato UP", src: prato7, category: "Decorativos", price: "R$ 88" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-emerald-50 p-4 font-sans">
      {/* Banner */}
      <header className="max-w-5xl mx-auto rounded-xl overflow-hidden shadow-lg">
        <img src={banner} alt="Banner loja" className="w-full h-44 object-cover sm:h-56 md:h-64" />
      </header>

      {/* Menu principal */}
      <nav className="max-w-5xl mx-auto mt-4 flex justify-center gap-3 flex-wrap">
        {menu.map((m) => (
          <button
            key={m}
            className="px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-sm text-sm md:text-base hover:scale-105 transition-transform"
          >
            {m}
          </button>
        ))}
      </nav>

      {/* Galeria de produtos */}
      <main className="max-w-5xl mx-auto mt-6">
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.id} className="bg-white rounded-2xl p-4 shadow-md flex flex-col items-center">
              <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                <img src={p.src} alt={p.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform" />
              </div>

              <div className="mt-3 text-center">
                <h3 className="text-sm md:text-base font-medium text-gray-800">{p.title}</h3>
                <p className="text-xs text-gray-500">{p.category}</p>
                <p className="mt-2 font-semibold">{p.price}</p>
              </div>

              <div className="mt-4 w-full flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-rose-100 hover:bg-rose-200 text-sm">Ver</button>
                <button className="flex-1 py-2 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-sm">Comprar</button>
              </div>
            </article>
          ))}
        </section>

        {/* Rodapé */}
        <footer className="mt-8 mb-12 bg-white/60 rounded-2xl p-6 text-center shadow-sm">
          <p className="text-sm text-gray-600">Feito à mão com carinho — Parede da Memória</p>
        </footer>
      </main>
    </div>
  );
}
