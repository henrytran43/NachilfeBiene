import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dunkelbraun text-brand-offwhite pt-16 pb-8 border-t border-brand-cappuccino">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-white">
                <img 
                  src="/logo.png" 
                  alt="Nachhilfe Biene Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif font-bold text-xl tracking-tight hidden sm:block">Nachhilfe Biene</span>
            </Link>
            <p className="text-brand-creme text-sm leading-relaxed max-w-xs">
              Deutsch-Nachhilfe mit Herz, Struktur und Erfolg. Individuelle Unterstützung für
              Schülerinnen und Schüler – gezielt und nah am Unterricht.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg text-brand-honig mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-brand-creme hover:text-white transition-colors text-sm">Startseite</Link>
              </li>
              <li>
                <Link href="/ueber-mich" className="text-brand-creme hover:text-white transition-colors text-sm">Über mich</Link>
              </li>
              <li>
                <Link href="/leistungen-preise" className="text-brand-creme hover:text-white transition-colors text-sm">Leistungen & Preise</Link>
              </li>
              <li>
                <Link href="/buergergeld" className="text-brand-creme hover:text-white transition-colors text-sm">Bürgergeld Info</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif font-semibold text-lg text-brand-honig mb-4">Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:bildung.biene@gmail.com" className="flex items-start gap-3 group">
                  <Mail className="w-5 h-5 text-brand-beige group-hover:text-brand-honig transition-colors shrink-0" />
                  <span className="text-brand-creme group-hover:text-white transition-colors text-sm">bildung.biene@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:01792407241" className="flex items-start gap-3 group">
                  <Phone className="w-5 h-5 text-brand-beige group-hover:text-brand-honig transition-colors shrink-0" />
                  <span className="text-brand-creme group-hover:text-white transition-colors text-sm">0179 2407241</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-beige shrink-0" />
                  <span className="text-brand-creme text-sm">
                    Online, bei dir zu Hause <br /> oder in der Bibliothek
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Legal / Social Placeholder */}
          <div>
            <h3 className="font-serif font-semibold text-lg text-brand-honig mb-4">Rechtliches</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/impressum" className="text-brand-creme hover:text-white transition-colors text-sm">Impressum</Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-brand-creme hover:text-white transition-colors text-sm">Datenschutz</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-brand-cappuccino/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-creme/60 text-sm">
            &copy; {new Date().getFullYear()} Nachhilfeinstitut Biene. Alle Rechte vorbehalten.
          </p>
          <p className="text-brand-creme/60 text-sm">
            Ein Angebot zur Förderung durch das <Link href="/buergergeld" className="text-brand-honig hover:underline">Bürgergeld</Link> möglich.
          </p>
        </div>
      </div>
    </footer>
  );
}
