"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Automatizacion con inteligencia artificial",
    text: "Flujos que reducen tareas repetitivas, ordenan informacion y ayudan a tomar mejores decisiones.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Ingenieria de software a medida",
    text: "Equipos de desarrollo creando paneles, sistemas internos, integraciones y experiencias web modernas.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Datos claros para vender mejor",
    text: "Reportes, inventarios, clientes y ventas organizados en un sistema simple de usar.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
  }
];

export function InnovationCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[current];

  function previous() {
    setCurrent((value) => (value - 1 + slides.length) % slides.length);
  }

  function next() {
    setCurrent((value) => (value + 1) % slides.length);
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="relative h-[340px] sm:h-[430px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <img src={slide.image} alt={slide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-200">Innovacion aplicada</p>
              <h3 className="max-w-xl text-2xl font-bold sm:text-3xl">{slide.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-100 sm:text-base">{slide.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute right-4 top-4 flex gap-2">
        <button onClick={previous} aria-label="Anterior" className="grid h-10 w-10 place-items-center rounded-md bg-white/90 text-slate-800 shadow-sm transition hover:bg-white">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} aria-label="Siguiente" className="grid h-10 w-10 place-items-center rounded-md bg-white/90 text-slate-800 shadow-sm transition hover:bg-white">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        {slides.map((item, index) => (
          <button
            key={item.title}
            onClick={() => setCurrent(index)}
            aria-label={`Ver ${item.title}`}
            className={`h-2.5 rounded-full transition ${current === index ? "w-8 bg-white" : "w-2.5 bg-white/55"}`}
          />
        ))}
      </div>
    </div>
  );
}
