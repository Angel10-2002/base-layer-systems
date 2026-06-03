"use client";

import { motion } from "framer-motion";
import { InnovationCarousel } from "@/components/InnovationCarousel";
import { ArrowRight, BarChart3, CheckCircle2, Facebook, HeartPulse, Instagram, Linkedin, Menu, MessageCircle, ShoppingCart, UtensilsCrossed, X } from "lucide-react";
import { useState } from "react";

const nav = [
  ["Servicios", "#servicios"],
  ["Innovacion", "#innovacion"],
  ["Precios", "#precios"],
  ["Contacto", "#contacto"]
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/" },
  { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" }
];

const systems = [
  {
    icon: ShoppingCart,
    title: "Sistemas Basicos",
    price: "Desde S/ 1,000",
    text: "Caja, productos, clientes, inventario, reportes y control diario para negocios en crecimiento.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80"
  },
  {
    icon: HeartPulse,
    title: "Sistemas Standard",
    price: "Desde S/ 2,000",
    text: "Citas, historias, pacientes, profesionales, recetas y seguimiento desde una plataforma ordenada.",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80"
  },
  {
    icon: UtensilsCrossed,
    title: "Sistemas Enterprise",
    price: "Desde S/ 3,000",
    text: "Pedidos, mesas, cocina, delivery, caja, insumos y reportes para operar con menos friccion.",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"
  }
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Base Layer Systems",
    telephone: "+51997630035",
    areaServed: "Peru",
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "1000",
      highPrice: "3000",
      priceCurrency: "PEN"
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <a href="#inicio" className="grid h-16 w-16 shrink-0 place-items-center" aria-label="Inicio">
              <img src="/logo-basic.png" alt="Base Layer Systems" className="h-full w-full scale-[1.85] object-contain drop-shadow-sm" />
            </a>
            <div className="hidden items-center gap-2 sm:flex">
              {socials.map(({ icon: SocialIcon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-9 w-9 place-items-center rounded-md border border-slate-200 text-slate-600 transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <SocialIcon size={18} />
                </a>
              ))}
            </div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            {nav.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-medium text-slate-600 transition hover:text-emerald-700">
                {label}
              </a>
            ))}
          </div>
          <a href="https://wa.me/51997630035" target="_blank" rel="noreferrer" className="hidden rounded-md bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 md:block">
            WhatsApp
          </a>
          <button onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-slate-800 md:hidden" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {open && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            {nav.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <section id="inicio" className="relative mx-auto grid min-h-screen w-full max-w-7xl items-center gap-8 px-4 pb-12 pt-28 sm:px-6 lg:grid-cols-[.92fr_1.08fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-8 flex flex-col gap-5 sm:max-w-2xl sm:flex-row sm:items-center">
            <div className="grid h-32 w-32 shrink-0 place-items-center sm:h-36 sm:w-36">
              <img src="/logo-basic.png" alt="Logo de Base Layer Systems" className="h-full w-full scale-[1.95] object-contain drop-shadow-md" />
            </div>
            <div>
              <p className="text-3xl font-black uppercase leading-none tracking-wide text-[#244a9b] sm:text-4xl">
                BASE LAYER <span className="text-[#b8aedf]">SYSTEMS</span>
              </p>
              <p className="mt-4 max-w-md text-base leading-7 text-slate-600">Soluciones digitales para negocios, automatizacion e inteligencia artificial aplicada.</p>
            </div>
          </div>
          <div className="mb-5 inline-flex rounded-md bg-emerald-50 px-3 py-2 text-xs font-bold uppercase tracking-wide text-emerald-700">
            Desarrollo web y sistemas a medida
          </div>
          <h1 className="text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Tecnologia, Innovacion e IA en tu negocio
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Creamos sistemas de ventas, clinicos, restaurantes y soluciones personalizadas que ayudan a ordenar procesos, vender mejor y ahorrar tiempo sin complicar a tu equipo.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#servicios" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-emerald-700">
              Ver ejemplos
              <ArrowRight size={17} />
            </a>
            <a href="https://wa.me/51997630035" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-700 transition hover:border-emerald-500">
              <MessageCircle size={18} />
              Hablar con asesor
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["S/ 1,000", "Precio inicial"],
              ["S/ 3,000", "Proyectos completos"],
              ["100%", "Adaptado a tu rubro"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
                <p className="text-xl font-bold text-emerald-700">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <InnovationCarousel />
        </motion.div>
      </section>

      <section id="servicios" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Sistemas referenciales</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950 md:text-5xl">Soluciones que se entienden rapido</h2>
          <p className="mt-4 leading-7 text-slate-600">Cada sistema se adapta al flujo real de tu negocio. La idea es que tu equipo lo use sin sentir que necesita capacitacion eterna.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {systems.map((system) => {
            const SystemIcon = system.icon;
            return (
              <article key={system.title} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
                <img src={system.image} alt={system.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-emerald-50 text-emerald-700">
                      <SystemIcon size={22} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950">{system.title}</h3>
                      <p className="text-sm font-bold text-emerald-700">{system.price}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{system.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="innovacion" className="bg-white/70 px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Tecnologia e IA</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 md:text-5xl">Innovacion sin volver dificil lo cotidiano</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Podemos integrar automatizaciones, reportes inteligentes, alertas, asistentes internos y paneles para que la informacion importante aparezca cuando la necesitas.
            </p>
            <div className="mt-6 grid gap-3">
              {["Automatizacion de tareas", "Paneles con indicadores", "Integraciones con WhatsApp, pagos o inventario"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md bg-white p-3 shadow-soft">
                  <CheckCircle2 className="text-emerald-600" size={20} />
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <InnovationCarousel />
        </div>
      </section>

      <section id="precios" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            ["Inicial", "Desde S/ 1,000", "Ideal para una primera version con funciones principales y panel administrativo."],
            ["Negocio", "S/ 1,500 - S/ 2,300", "Para ventas, restaurantes o clinicas con reportes, usuarios y flujo completo."],
            ["Avanzado", "Hasta S/ 3,000", "Incluye automatizaciones, integraciones, IA referencial y modulos personalizados."]
          ].map(([name, price, text]) => (
            <article key={name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
              <BarChart3 className="mb-4 text-emerald-600" />
              <h3 className="text-xl font-bold text-slate-950">{name}</h3>
              <p className="mt-3 text-2xl font-black text-emerald-700">{price}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto" className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6">
        <div className="grid gap-6 rounded-lg bg-slate-950 p-6 text-white shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <div className="mb-4 inline-flex rounded-md bg-emerald-500/20 px-3 py-2 text-xs font-bold uppercase tracking-wide text-emerald-200">
              Contacto con asesor
            </div>
            <h2 className="text-3xl font-black md:text-4xl">Conversemos sobre el sistema que necesitas</h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Te ayudo a definir funciones, tiempos y presupuesto segun tu rubro. Puedes escribir por WhatsApp y contarme que proceso quieres mejorar.
            </p>
          </div>
          <a href="https://wa.me/51997630035" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-white">
            <MessageCircle size={20} />
            WhatsApp 997630035
          </a>
        </div>
      </section>

      <a href="https://wa.me/51997630035" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-soft transition hover:bg-emerald-600">
        <MessageCircle size={26} />
      </a>

      <footer className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center">
              <img src="/logo-basic.png" alt="Base Layer Systems" className="h-full w-full scale-[1.8] object-contain" />
            </span>
            <span className="font-black uppercase tracking-wide text-[#244a9b]">BASE LAYER <span className="text-[#b8aedf]">SYSTEMS</span></span>
          </div>
          <span>Sistemas web, automatizacion e inteligencia artificial aplicada a negocios.</span>
        </div>
      </footer>
    </main>
  );
}
