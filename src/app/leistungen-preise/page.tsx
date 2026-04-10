"use client";

import { motion } from "framer-motion";
import { LineChart, BookOpenCheck, SpellCheck, Languages, PenTool, Laptop, Home, Building2, Check } from "lucide-react";
import Link from "next/link";

export default function LeistungenPreise() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const leistungen = [
    { icon: LineChart, title: "Noten verbessern", desc: "Gemeinsam arbeiten wir Lücken auf und sichern langfristige Lernerfolge." },
    { icon: BookOpenCheck, title: "Abiturvorbereitung", desc: "Gezieltes Training für Textanalysen, Erörterungen und Prüfungsformate." },
    { icon: SpellCheck, title: "Rechtschreibung", desc: "Sicherheit in Grammatik, Zeichensetzung und Ausdrucksvermögen." },
    { icon: Languages, title: "Deutsch als Fremdsprache", desc: "Unterstützung beim Spracherwerb und der Integration in den Schulalltag." },
    { icon: PenTool, title: "Korrekturhilfe", desc: "Hilfe beim Überarbeiten von Referaten, Hausarbeiten und Klausuren." }
  ];

  const orte = [
    { icon: Laptop, title: "Online über Teams", desc: "Flexibel und bequem von überall aus lernen." },
    { icon: Home, title: "Bei dir zu Hause", desc: "In gewohnter und entspannter Lernumgebung." },
    { icon: Building2, title: "In der Bibliothek", desc: "Fokussiertes Arbeiten an einem neutralen Ort." }
  ];

  const preise = [
    { 
      title: "Einzelunterricht", 
      price: "35€", 
      unit: "pro 45 Minuten",
      desc: "Maximale Aufmerksamkeit und individuelle Förderung nach deinem Tempo.",
      popular: true
    },
    { 
      title: "Zu zweit", 
      price: "25€", 
      unit: "pro Person / 45 Min",
      desc: "Mit einem Freund oder einer Klassenkameradin gemeinsam lernen.",
      popular: false
    },
    { 
      title: "Gruppe", 
      price: "20€", 
      unit: "pro Person / 45 Min",
      desc: "Interaktives Lernen in einer kleinen, motivierenden Lerngruppe.",
      popular: false
    }
  ];

  return (
    <div className="bg-brand-offwhite min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial="hidden" animate="visible" variants={fadeIn}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-beige/50 text-brand-cappuccino font-medium text-sm mb-4 border border-brand-cappuccino/20">
            Angebot & Konditionen
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dunkelbraun mb-6">
            So unterstütze ich dich
          </h1>
          <p className="text-lg text-brand-dunkelbraun/80">
            Transparente Preise und passgenaue Angebote für deinen schulischen Erfolg.
          </p>
        </motion.div>

        {/* Leistungen */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
          className="mb-24"
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dunkelbraun">Ich helfe dir bei:</h2>
            <div className="h-px bg-brand-beige flex-grow hidden sm:block"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leistungen.map((item, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-white p-6 rounded-3xl border border-brand-creme shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="w-12 h-12 bg-brand-beige/30 text-brand-cappuccino rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-honig transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-dunkelbraun mb-2">{item.title}</h3>
                <p className="text-brand-dunkelbraun/70">{item.desc}</p>
                {/* Honeycomb decor */}
                <div className="absolute -bottom-6 -right-6 text-brand-creme/50 transform rotate-12 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg width="100" height="100" viewBox="0 0 100 100" fill="currentColor">
                    <polygon points="50 3, 93 28, 93 72, 50 97, 7 72, 7 28"></polygon>
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Orte */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
          className="mb-24 bg-brand-creme/50 rounded-3xl p-8 md:p-12 border border-brand-beige/50"
        >
           <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-dunkelbraun mb-4">Wo findet der Unterricht statt?</h2>
            <p className="text-brand-dunkelbraun/80 max-w-2xl mx-auto">Wir finden die Umgebung, in der du am besten lernen kannst.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {orte.map((ort, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center border border-white shadow-sm">
                <div className="w-12 h-12 mx-auto bg-brand-honig/20 text-brand-cappuccino rounded-full flex items-center justify-center mb-4">
                  <ort.icon size={24} />
                </div>
                <h3 className="text-lg font-serif font-bold text-brand-dunkelbraun mb-2">{ort.title}</h3>
                <p className="text-sm text-brand-dunkelbraun/70">{ort.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Preise */}
        <motion.section 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dunkelbraun mb-4">Transparente Preise</h2>
            <p className="text-brand-dunkelbraun/80 max-w-2xl mx-auto">
              Fair, übersichtlich und ohne versteckte Kosten. Ein kostenentloses Erstgespräch ist immer inklusive.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {preise.map((paket, i) => (
              <motion.div key={i} variants={fadeIn} className={`bg-white rounded-3xl p-8 border ${paket.popular ? 'border-brand-honig shadow-lg md:scale-105 z-10 relative' : 'border-brand-creme shadow border-t-4 border-t-transparent'}`}>
                {paket.popular && (
                  <div className="absolute top-0 right-0 left-0 flex justify-center -mt-4">
                    <span className="bg-brand-honig text-brand-dunkelbraun text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-sm">
                      Am beliebtesten
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-serif font-bold text-brand-dunkelbraun mb-2">{paket.title}</h3>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-4xl font-bold text-brand-cappuccino">{paket.price}</span>
                  <span className="text-sm text-brand-dunkelbraun/60 pb-1">{paket.unit}</span>
                </div>
                <p className="text-brand-dunkelbraun/80 text-sm mb-8 min-h-[60px]">
                  {paket.desc}
                </p>
                <Link href="/kontakt" className={`block text-center w-full py-3 rounded-full font-medium transition-colors ${paket.popular ? 'bg-brand-dunkelbraun text-white hover:bg-brand-cappuccino' : 'bg-brand-creme text-brand-dunkelbraun hover:bg-brand-beige'}`}>
                  Jetzt anfragen
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeIn} className="mt-16 bg-brand-honig/10 border border-brand-honig/30 rounded-2xl p-6 text-center max-w-2xl mx-auto">
            <h4 className="font-serif font-bold text-brand-dunkelbraun mb-2">Du beziehst Bürgergeld?</h4>
            <p className="text-brand-dunkelbraun/80 text-sm mb-4">
              Dann kann die Nachhilfe für dich <strong>komplett kostenfrei</strong> sein.
            </p>
            <Link href="/buergergeld" className="text-brand-cappuccino font-medium hover:text-brand-honig underline underline-offset-4 decoration-2">
              Alle Infos zur Kostenübernahme lesen
            </Link>
          </motion.div>
        </motion.section>

      </div>
    </div>
  );
}
