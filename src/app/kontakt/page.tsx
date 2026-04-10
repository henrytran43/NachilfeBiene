"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function Kontakt() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_KEY_HERE",
          from_name: "Nachhilfeinstitut Biene (Website)",
          subject: formData.subject || `Neue Kontaktanfrage von ${formData.name}`,
          replyto: formData.email,
          Name: formData.name,
          "E-Mail-Adresse": formData.email,
          "Betreff / Klasse": formData.subject || "Nicht angegeben",
          Nachricht: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        console.error("Web3Forms Error:", result);
        setStatus("error");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="bg-brand-offwhite min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial="hidden" animate="visible" variants={fadeIn}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-brand-beige/50 text-brand-cappuccino font-medium text-sm mb-4 border border-brand-cappuccino/20">
            Kostenloses Erstgespräch
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dunkelbraun mb-6">
            Lass uns sprechen
          </h1>
          <p className="text-lg text-brand-dunkelbraun/80">
            Sie können mich gerne anrufen oder schreiben, damit wir gemeinsam einen ersten 
            Eindruck der Lage gewinnen und den passenden Weg finden.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-brand-creme">
          
          {/* Contact Info (Left) */}
          <div className="w-full lg:w-2/5 md:bg-brand-dunkelbraun p-8 md:p-12 text-brand-dunkelbraun md:text-brand-offwhite relative overflow-hidden bg-brand-offwhite">
            <div className="relative z-10 hidden md:block">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-brand-cappuccino/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-brand-honig/20 rounded-full blur-2xl"></div>
            </div>

            <div className="relative z-20">
              <h2 className="text-2xl font-serif font-bold mb-8 md:text-brand-honig text-brand-cappuccino">Kontaktinformationen</h2>
              
              <ul className="space-y-8">
                <li>
                  <a href="tel:01792407241" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0 md:group-hover:bg-brand-honig md:group-hover:text-brand-dunkelbraun md:group-hover:border-transparent group-hover:bg-brand-honig transition-colors group-hover:border-transparent">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="block text-sm opacity-80 mb-1">Telefon / WhatsApp</span>
                      <span className="font-semibold text-lg md:group-hover:text-brand-honig transition-colors">0179 2407241</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:bildung.biene@gmail.com" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0 md:group-hover:bg-brand-honig md:group-hover:text-brand-dunkelbraun md:group-hover:border-transparent group-hover:bg-brand-honig transition-colors group-hover:border-transparent">
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className="block text-sm opacity-80 mb-1">E-Mail Adresse</span>
                      <span className="font-semibold text-lg max-w-[200px] break-words md:group-hover:text-brand-honig transition-colors">bildung.biene@gmail.com</span>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-4 pb-2">
                    <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <span className="block text-sm opacity-80 mb-1">Unterrichtsorte</span>
                      <span className="font-semibold text-lg leading-snug">Online (Teams)<br/>Bei dir zu Hause<br/>In der Bibliothek</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            
            <hr className="md:hidden mt-8 border-brand-cappuccino/20" />
          </div>

          {/* Form (Right) */}
          <div className="w-full lg:w-3/5 p-8 md:p-12 relative flex flex-col justify-center">
            
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="bg-brand-honig/10 border border-brand-honig text-brand-dunkelbraun p-8 md:p-12 rounded-3xl flex flex-col items-center justify-center text-center h-full min-h-[400px] relative overflow-hidden"
              >
                {/* Decorative Bees */}
                <span className="absolute top-10 left-10 text-4xl opacity-40 -rotate-12 animate-pulse">🐝</span>
                <span className="absolute bottom-16 right-12 text-5xl opacity-40 rotate-[25deg] animate-bounce" style={{animationDuration: '3s'}}>🐝</span>
                <span className="absolute top-1/4 right-8 text-2xl opacity-30 rotate-45">🐝</span>
                <span className="absolute bottom-1/4 left-8 text-3xl opacity-30 -rotate-[15deg]">🐝</span>
                
                {/* Honeycomb decoration */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#A67C52 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>

                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-brand-honig shadow-md mb-6 relative z-10 bg-white">
                  <img src="/logo.png" alt="Nachhilfe Biene Logo" className="w-full h-full object-cover" />
                </div>
                
                <h3 className="text-3xl font-serif font-bold mb-3 relative z-10 text-brand-dunkelbraun">Vielen Dank!</h3>
                <p className="text-lg relative z-10 max-w-sm">Ihre Nachricht wurde erfolgreich versendet. Ich werde mich in Kürze bei Ihnen melden.</p>
                <button 
                  onClick={() => setStatus("idle")}
                  className="mt-8 px-8 py-3 bg-brand-dunkelbraun text-white rounded-full font-medium hover:bg-brand-cappuccino transition-colors relative z-10 shadow-sm"
                >
                  Neue Nachricht schreiben
                </button>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-serif font-bold text-brand-dunkelbraun mb-8">Schreiben Sie mir direkt</h2>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-brand-dunkelbraun/80">Ihr Name *</label>
                      <input 
                        type="text" 
                        id="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-brand-offwhite border border-brand-creme focus:border-brand-honig focus:ring-2 focus:ring-brand-honig/20 outline-none transition-all"
                        placeholder="Max Mustermann"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-brand-dunkelbraun/80">Ihre E-Mail *</label>
                      <input 
                        type="email" 
                        id="email" 
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-brand-offwhite border border-brand-creme focus:border-brand-honig focus:ring-2 focus:ring-brand-honig/20 outline-none transition-all"
                        placeholder="max@beispiel.de"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-brand-dunkelbraun/80">Betreff / Klasse (optional)</label>
                    <input 
                      type="text" 
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-offwhite border border-brand-creme focus:border-brand-honig focus:ring-2 focus:ring-brand-honig/20 outline-none transition-all"
                      placeholder="z.B. Nachhilfe 8. Klasse Gymnasium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-brand-dunkelbraun/80">Ihre Nachricht *</label>
                    <textarea 
                      id="message" 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-offwhite border border-brand-creme focus:border-brand-honig focus:ring-2 focus:ring-brand-honig/20 outline-none transition-all resize-y"
                      placeholder="Wie kann ich Ihnen oder Ihrem Kind weiterhelfen?"
                    ></textarea>
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm">
                      <AlertCircle size={16} />
                      <span>Es gab ein Problem beim Senden. Bitte versuchen Sie es später erneut oder rufen Sie an.</span>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto px-8 py-4 bg-brand-dunkelbraun text-brand-offwhite rounded-full font-medium hover:bg-brand-cappuccino transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>Nachricht wird gesendet...</>
                    ) : (
                      <>Nachricht direkt senden <Send size={18} /></>
                    )}
                  </button>
                  <p className="text-xs text-brand-dunkelbraun/50 mt-4">
                    *Ihre Daten werden sicher und direkt ohne Mail-Programm gesendet.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
