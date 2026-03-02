import { motion } from 'motion/react';
import { Pizza, Clock, MapPin, Phone, Instagram, Facebook, ChevronDown, ChevronUp, Star, QrCode } from 'lucide-react';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { MENU_DATA, MenuSection } from './menuData';

const Logo = () => (
  <div className="relative w-48 h-48 mx-auto mb-8">
    <div className="absolute inset-0 border-8 border-ita-red rounded-full flex items-center justify-center bg-white overflow-hidden">
      <div className="text-center px-4">
        <div className="text-ita-red font-serif text-xl font-bold uppercase tracking-widest leading-none">Pizzeria</div>
        <div className="bg-ita-green text-white font-bold text-2xl px-2 py-1 my-1 transform -rotate-2">Doppio ZERO</div>
        <div className="text-gray-800 text-xs font-semibold italic">da TENERELLI</div>
        <div className="text-ita-green text-[10px] font-bold mt-1 uppercase tracking-tighter">Pizzaioli dal 1979</div>
      </div>
    </div>
  </div>
);

const Section = ({ section }: { section: MenuSection; key?: number | string }) => {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = section.icon;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-t-2xl border-b border-black/5 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg bg-gray-50 ${section.color}`}>
            <Icon size={24} />
          </div>
          <h2 className="font-serif text-xl font-bold text-gray-800">{section.title}</h2>
        </div>
        {isOpen ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
      </button>
      
      {isOpen && (
        <div className="bg-white rounded-b-2xl shadow-sm p-6 space-y-1">
          {section.items.map((item, idx) => (
            <div key={idx} className="item-row group">
              <div className="flex-1">
                <div className="item-name group-hover:text-ita-green transition-colors">{item.name}</div>
                {item.ingredients && <div className="item-ingredients">{item.ingredients}</div>}
              </div>
              <div className="item-price">€ {item.price}</div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <header className="relative bg-ita-green text-white pt-16 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-ita-red"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Logo />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            DOPPIO ZERO
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl opacity-90 font-light tracking-widest uppercase"
          >
            Pizzaioli da Generazioni - Dal 1979
          </motion.p>
        </div>
        
        {/* Decorative Pizza Icons */}
        <Pizza className="absolute -bottom-10 -left-10 text-white/10 w-48 h-48 rotate-12" />
        <Pizza className="absolute -top-10 -right-10 text-white/10 w-48 h-48 -rotate-12" />
      </header>

      {/* Info Bar */}
      <div className="max-w-4xl mx-auto -mt-12 px-4 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-black/5 pb-4 md:pb-0 md:pr-4">
            <div className="bg-ita-green/10 p-3 rounded-2xl text-ita-green">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Orari</div>
              <div className="text-sm font-semibold">19:00 - 23:00</div>
              <div className="text-xs text-ita-red font-bold">Chiuso il Martedì</div>
            </div>
          </div>
          <a 
            href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x13380416f813ab5b:0x48c41041a04a7ffc?sa=X&ved=1t:8290&ictx=111"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-black/5 pb-4 md:pb-0 md:pr-4 hover:bg-gray-50 transition-colors rounded-xl"
          >
            <div className="bg-ita-red/10 p-3 rounded-2xl text-ita-red">
              <MapPin size={24} />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Posizione</div>
              <div className="text-sm font-semibold">Via A. Perrone Capano, 8</div>
              <div className="text-xs text-gray-500">76125 Trani (BT)</div>
            </div>
          </a>
          <a 
            href="tel:+393402743555"
            className="flex items-center gap-4 hover:bg-gray-50 transition-colors rounded-xl"
          >
            <div className="bg-amber-100 p-3 rounded-2xl text-amber-600">
              <Phone size={24} />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase font-bold tracking-wider">Contatti</div>
              <div className="text-sm font-semibold">340 274 3555</div>
              <div className="text-xs text-gray-500">Prenota il tuo tavolo</div>
            </div>
          </a>
        </div>
      </div>

      {/* Menu Content */}
      <main className="max-w-4xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl font-bold">Il Nostro Menù</h2>
          <div className="flex gap-2">
            <div className="w-8 h-1 bg-ita-green rounded-full"></div>
            <div className="w-8 h-1 bg-white border border-black/5 rounded-full"></div>
            <div className="w-8 h-1 bg-ita-red rounded-full"></div>
          </div>
        </div>

        {/* Special Offers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-ita-green text-white p-6 rounded-3xl shadow-lg relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="text-sm uppercase font-bold tracking-widest mb-1 opacity-80">Dal Lunedì al Venerdì</div>
              <div className="text-4xl font-serif font-bold mb-2">Menù € 8</div>
              <p className="text-sm opacity-90 italic">Bruschetta + Pizza a scelta + Bevanda</p>
            </div>
            <Pizza className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 rotate-12" />
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-ita-red text-white p-6 rounded-3xl shadow-lg relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="text-sm uppercase font-bold tracking-widest mb-1 opacity-80">Dal Lunedì alla Domenica</div>
              <div className="text-4xl font-serif font-bold mb-2">Menù € 12</div>
              <p className="text-sm opacity-90 italic">Bruschetta + Pizza a scelta + Bevanda (Sabato Escluso)</p>
            </div>
            <Star className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 -rotate-12" />
          </motion.div>
        </div>

        {/* Menu Sections */}
        {MENU_DATA.map((section, index) => (
          <Section key={index} section={section} />
        ))}

        {/* Footer Info */}
        <div className="mt-12 p-8 bg-white rounded-3xl shadow-sm border border-black/5 text-center">
          <Logo />
          <p className="font-serif text-xl italic text-gray-600 mb-6">
            "La passione per la pizza, tramandata di padre in figlio."
          </p>
          <div className="flex justify-center gap-6 mb-12">
            <a 
              href="https://www.instagram.com/pizzeria_doppio_zero_trani/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-50 text-ita-green hover:bg-ita-green hover:text-white transition-all"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://www.facebook.com/p/Pizzeria-doppio-zero-trani-100049803888940/?locale=it_IT" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-50 text-ita-red hover:bg-ita-red hover:text-white transition-all"
            >
              <Facebook size={24} />
            </a>
          </div>

          {/* QR Code Section */}
          <div className="bg-gray-50 rounded-3xl p-8 border border-dashed border-gray-200">
            <div className="flex items-center justify-center gap-2 mb-4 text-gray-500 uppercase tracking-widest text-xs font-bold">
              <QrCode size={16} />
              <span>Mostra il Menù ai clienti</span>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm inline-block mb-4">
              <QRCodeSVG 
                value={window.location.href} 
                size={160}
                level="H"
                includeMargin={true}
                imageSettings={{
                  src: "https://cdn-icons-png.flaticon.com/512/3132/3132693.png",
                  x: undefined,
                  y: undefined,
                  height: 24,
                  width: 24,
                  excavate: true,
                }}
              />
            </div>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              Fai inquadrare questo codice per aprire il menù digitale direttamente sul cellulare.
            </p>
          </div>

          <div className="text-xs text-gray-400 uppercase tracking-widest mt-12">
            Pizzeria Doppio Zero da Tenerelli © 2024
          </div>
        </div>
      </main>

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a 
          href="tel:+393402743555"
          className="bg-ita-green text-white p-4 rounded-full shadow-2xl flex items-center gap-2"
        >
          <Phone size={20} />
          <span className="font-bold">Chiama</span>
        </a>
      </div>
    </div>
  );
}
