import { LucideIcon, Pizza, Sandwich, Beer, CupSoda, Flame, Star, Clock } from 'lucide-react';

export interface MenuItem {
  name: string;
  ingredients?: string;
  price: string;
  isSpecial?: boolean;
}

export interface MenuSection {
  title: string;
  icon: LucideIcon;
  items: MenuItem[];
  color: string;
}

export const MENU_DATA: MenuSection[] = [
  {
    title: "Le Classiche Pizze Rosse",
    icon: Pizza,
    color: "text-red-600",
    items: [
      { name: "CICCIO", ingredients: "Olio EVO, sale, origano", price: "2,00" },
      { name: "MARGHERITA", ingredients: "Pomodoro, mozzarella, olio EVO, origano", price: "5,00" },
      { name: "CAPRICCIOSA", ingredients: "Pomodoro, mozzarella, capperi, carciofi, funghi, olive nere, olio EVO", price: "7,00" },
      { name: "ROMANA", ingredients: "Pomodoro, mozzarella, capperi", price: "5,50" },
      { name: "4 STAGIONI", ingredients: "Pomodoro, mozzarella, capperi, carciofi, funghi, prosciutto cotto, olive nere", price: "7,00" },
      { name: "NAPOLI", ingredients: "Pomodoro, mozzarella, capperi, acciughe", price: "6,00" },
      { name: "VIENNESE", ingredients: "Pomodoro, mozzarella, würstel", price: "6,00" },
      { name: "4 FORMAGGI", ingredients: "Pomodoro, mozzarella, emmenthal, fontina, scamorza affumicata, grana, crema di formaggio", price: "7,00" },
      { name: "FUMÈ", ingredients: "Pomodoro, mozzarella, scamorza affumicata, speck", price: "7,00" },
      { name: "SAN DANIELE", ingredients: "Pomodoro, mozzarella, prosciutto crudo", price: "7,00" },
      { name: "CAMPAGNOLA", ingredients: "Pomodoro, mozzarella, peperoni, melanzane grigliate, rucola", price: "7,00" },
      { name: "CALABRESE", ingredients: "Pomodoro, mozzarella, salame piccante, olio EVO", price: "6,00" },
      { name: "BOSCAIOLA", ingredients: "Pomodoro, mozzarella, peperoni, funghi, salame dolce", price: "7,00" },
      { name: "TONNO E CIPOLLA", ingredients: "Pomodoro, mozzarella, tonno, cipolla", price: "7,00" },
      { name: "FRANCESE", ingredients: "Pomodoro, mozzarella, funghi, briè, bacon", price: "7,00" },
      { name: "SICILIANA", ingredients: "Pomodoro, mozzarella, emmenthal, melanzane, basilico", price: "6,00" },
      { name: "MONTANARA", ingredients: "Pomodoro, mozzarella, funghi, pancetta, prosciutto cotto", price: "7,00" },
      { name: "ZUCCHINE", ingredients: "Pomodoro, mozzarella, zucchine grigliate, olio EVO", price: "6,00" },
      { name: "VEGETARIANA", ingredients: "Pomodoro, fresco, mozzarella, melanzane e zucchine grigliate, pane grattugiato", price: "7,00" },
    ]
  },
  {
    title: "Le Speciali Pizze Rosse",
    icon: Star,
    color: "text-red-700",
    items: [
      { name: "RUCHETTA E SPECK", ingredients: "Pomodoro, mozzarella, funghi, speck, rucola", price: "7,00" },
      { name: "CARCIOFI E SPECK", ingredients: "Pomodoro, mozzarella, carciofi, speck, rucola", price: "7,00" },
      { name: "EMMENCOTTO", ingredients: "Pomodoro, mozzarella, emmenthal, cotto, olive nere", price: "7,00" },
      { name: "GIOIOSA", ingredients: "Pomodoro, mozzarella, bacon, scamorza affumicata", price: "7,00" },
      { name: "STRACCIACCIUGHE", ingredients: "Pomodoro, mozzarella, stracciatella, acciughe, olive nere", price: "7,00" },
      { name: "VASENICOLA", ingredients: "Pomodoro, mozzarella, stracciatella, olive nere, basilico", price: "7,00" },
      { name: "MATÈ", ingredients: "Pomodoro, mozzarella, grana, funghi, crudo", price: "7,00" },
      { name: "SCUGNIZZA", ingredients: "Pomodoro, mozzarella, stracciatella, zucchine, olive nere, basilico", price: "7,00" },
      { name: "PIÙ", ingredients: "Pomodoro, mozzarella, acciughe, olive nere, basilico", price: "6,50" },
      { name: "MELANZANA BIG", ingredients: "Pomodoro, mozzarella, melanzane, acciughe, olive nere", price: "6,50" },
      { name: "MONTAGNA", ingredients: "Pomodoro, mozzarella, funghi, melanzane, speck, peperoncino", price: "7,00" },
      { name: "PICCANTINA", ingredients: "Pomodoro, mozzarella, scamorza affumicata, salame piccante, peperoncino", price: "6,50" },
      { name: "MESSICANA", ingredients: "Pomodoro, mozzarella, peperoni, norcia, olio EVO", price: "7,00" },
      { name: "TRANI", ingredients: "Pomodoro, mozzarella, stracciatella, cotto, philadelphia", price: "7,00" },
      { name: "PAESANELLA", ingredients: "Pomodoro, mozzarella, salsa tonnata, speck, olive nere", price: "7,00" },
      { name: "SAPORITA", ingredients: "Pomodoro, mozzarella, norcia, patate", price: "8,00" },
      { name: "DELIZIA", ingredients: "Pomodoro, stracciatella, speck, rucola", price: "7,00" },
      { name: "NORCIA", ingredients: "Pomodoro, mozzarella, scamorza affumicata, norcia", price: "7,00" },
      { name: "VALTELLINA", ingredients: "Pomodoro, mozzarella, bresaola, rucola, grana", price: "7,00" },
      { name: "VALTELLA", ingredients: "Pomodoro, mozzarella, pomodorini, scamorza affumicata, norcia", price: "7,00" },
      { name: "MAXIM", ingredients: "Pomodoro, mozzarella, salame dolce, formaggio francese, olive", price: "7,00" },
      { name: "NOCI E ZOLA", ingredients: "Pomodoro, mozzarella, gorgonzola, noci, speck", price: "8,00" },
      { name: "APPETITOSA", ingredients: "Pomodoro, mozzarella, funghi, speck, pistacchio", price: "8,00" },
      { name: "BONTÀ", ingredients: "Pomodoro, mozzarella, pistacchio, scamorza affumicata, zucchine", price: "7,50" },
      { name: "MURGIANA", ingredients: "Pomodoro, funghi, champignon freschi, norcia, rucola, grana", price: "8,00" },
      { name: "QUEEN", ingredients: "Pomodoro, mozzarella, scamorza affumicata, zucchine alla julienne, crema al pistacchio, olive nere, prosciutto crudo", price: "8,00" },
      { name: "INFERNO", ingredients: "Pomodoro, mozzarella, scamorza affumicata, zucchine alla julienne, salame piccante, rucola, stracciatella (fuori cottura), olio piccante", price: "8,00" },
    ]
  },
  {
    title: "Le Nostre Pizze Bianche",
    icon: Flame,
    color: "text-green-600",
    items: [
      { name: "CRUDALOLA", ingredients: "Mozzarella, pomodorini, rucola", price: "6,00" },
      { name: "DOPPIO ZERO", ingredients: "Mozzarella, pomodorini, fresco, scamorza affumicata, salame dolce, rucola", price: "7,00" },
      { name: "DELIZIOSA", ingredients: "Mozzarella, fontina, zucchine, prosciutto cotto", price: "7,00" },
      { name: "ARLECCHINO", ingredients: "Mozzarella, pomodorini freschi, pesto, prosciutto cotto, rucola", price: "7,00" },
      { name: "PURÈ", ingredients: "Mozzarella, patate, grana, prosciutto cotto", price: "7,00" },
      { name: "SOTTO E COPPA", ingredients: "Mozzarella, funghi, carciofi, pane grattugiato", price: "6,50" },
      { name: "SPINACINA", ingredients: "Mozzarella, spinaci, grana, olio EVO", price: "7,00" },
      { name: "CRUDA", ingredients: "Mozzarella, prosciutto crudo, philadelphia", price: "7,00" },
      { name: "A MODO MIO", ingredients: "Stracciatella, salame dolce, contadino", price: "6,50" },
      { name: "ARRABBIATA", ingredients: "Mozzarella, salame piccante, contadino, rucola", price: "6,50" },
      { name: "GENOVESE", ingredients: "Mozzarella, pesto genovese, grana, olio EVO", price: "6,00" },
      { name: "GRIGLIATA", ingredients: "Mozzarella, melanzane grigliate, pane grattugiato, grana, olio EVO", price: "7,00" },
      { name: "PRATAIOLA", ingredients: "Mozzarella, tonno, olive nere, rucola", price: "7,00" },
      { name: "TONNO E PATATE", ingredients: "Mozzarella, tonno, patate, rucola", price: "7,00" },
      { name: "PISTACCHIO", ingredients: "Mozzarella, pistacchio, mortadella", price: "7,00" },
      { name: "GAMBERETTI", ingredients: "Mozzarella, gamberetti, zucchine, olive", price: "8,00" },
      { name: "ELITE", ingredients: "Mozzarella, scamorza affumicata, crema di pistacchio, olive nere, funghi sott'olio, prosciutto cotto", price: "8,00" },
      { name: "PAZZA", ingredients: "Mozzarella, scamorza affumicata, capperi, formaggio francese, salame dolce, rucola", price: "8,00" },
    ]
  },
  {
    title: "Le Nostre Pizze con Bufala",
    icon: Star,
    color: "text-green-700",
    items: [
      { name: "BUFALINA", ingredients: "Pomodoro, bufala, basilico", price: "6,00" },
      { name: "CASERTANA", ingredients: "Pomodoro, bufala, salame dolce, olive nere", price: "7,50" },
      { name: "ABRUZZESE", ingredients: "Pomodoro, bufala, norcia, funghi", price: "8,00" },
      { name: "PUGLIESE", ingredients: "Pomodoro fresco, bufala, aglio, olio EVO, rucola", price: "7,00" },
      { name: "MOLISANA", ingredients: "Pomodoro fresco, bufala, carciofi, stracchino, rucola", price: "8,00" },
      { name: "ITALIA", ingredients: "Pomodoro, bufala, pecorino romano, pepe nero", price: "7,50" },
      { name: "BARESE", ingredients: "Bufala, cime di rapa, acciughe, olio EVO", price: "8,00" },
      { name: "DORIANA", ingredients: "Pomodoro, bufala, melanzane, pecorino, basilico", price: "7,50" },
      { name: "PIEMONTESE", ingredients: "Pomodoro, bufala, gorgonzola, speck", price: "8,00" },
      { name: "LUCANA", ingredients: "Pomodoro, bufala, pesto", price: "7,00" },
      { name: "EMILIANA", ingredients: "Pomodoro, bufala, prosciutto crudo, grana, rucola", price: "8,00" },
      { name: "VENEZIANA", ingredients: "Pomodoro, bufala, prosciutto crudo, carciofi", price: "8,00" },
      { name: "GUSTOSA", ingredients: "Pomodoro, bufala, zucchine, noci, philadelphia", price: "8,00" },
    ]
  },
  {
    title: "Piadine",
    icon: Sandwich,
    color: "text-amber-600",
    items: [
      { name: "DOPPIO ZERO", ingredients: "Speck, formaggio francese, maionese, mozzarella, pomodoro, rucola", price: "4,00" },
      { name: "SFIZIOSA", ingredients: "Prosciutto cotto, mozzarella, salsa tonnata, pomodoro", price: "4,00" },
      { name: "HIPPY", ingredients: "Prosciutto cotto, maionese, mozzarella, pomodoro, rucola", price: "4,00" },
      { name: "GIOIOSA", ingredients: "Speck, maionese, mozzarella, pomodoro", price: "4,00" },
      { name: "FRIVOLA", ingredients: "Carciofi, mozzarella, salsa tonnata", price: "3,50" },
      { name: "PARMA", ingredients: "Prosciutto crudo, maionese, funghi, pomodoro", price: "4,00" },
      { name: "LOLA", ingredients: "Speck, formaggio francese, pomodoro, rucola", price: "4,00" },
      { name: "DESERTO", ingredients: "Salame piccante, scamorza affumicata, grana, rucola", price: "3,50" },
      { name: "SESAMO", ingredients: "Prosciutto crudo, mozzarella, rucola", price: "3,50" },
      { name: "ALADINO", ingredients: "Salame dolce, scamorza affumicata, maionese, rucola", price: "3,50" },
      { name: "PICCANTINA", ingredients: "Mozzarella, salame piccante, pomodoro, maionese", price: "3,50" },
    ]
  },
  {
    title: "I Nostri Pizzoni",
    icon: Pizza,
    color: "text-red-800",
    items: [
      { name: "PIZZONE MARGHERITA", price: "10,00" },
      { name: "PIZZONE METÀ MARGHERITA E METÀ FARCITO", price: "12,00" },
      { name: "PIZZONE CON FARCITURA INTERA", price: "16,00" },
      { name: "PIZZONE MARGHERITA CON BUFALA", price: "15,00" },
      { name: "PIZZONE CON BUFALA FARCITO", price: "18,00" },
    ]
  },
  {
    title: "Bibite",
    icon: CupSoda,
    color: "text-blue-600",
    items: [
      { name: "ACQUA NATURALE / FRIZZANTE", price: "1,00" },
      { name: "COCA COLA", price: "1,50" },
      { name: "COCA COLA ZERO", price: "2,00" },
      { name: "FANTA", price: "1,50" },
      { name: "CHINOTTO", price: "1,50" },
      { name: "SPRITE", price: "1,50" },
      { name: "THÈ LIMONE / PESCA", price: "1,50" },
      { name: "LEMON SODA", price: "1,50" },
    ]
  },
  {
    title: "Birre",
    icon: Beer,
    color: "text-amber-700",
    items: [
      { name: "BECK'S 33 cl", price: "2,50" },
      { name: "PERONI 33 cl", price: "1,50" },
      { name: "PERONI 66 cl", price: "3,00" },
      { name: "PERONI LIMONE 33 cl", price: "2,50" },
      { name: "NASTRO AZZURRO 33 cl", price: "2,50" },
      { name: "TENNENT'S 33 cl", price: "3,00" },
      { name: "ICHNUSA 33 cl", price: "3,00" },
    ]
  }
];
