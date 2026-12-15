/* Dati delle camere e degli spazi comuni per index.html (foto del titolare in assets/photos).
   Modifica qui nomi, prezzi e gallerie: entrambe le pagine si aggiornano. */
(() => {
'use strict';
const ROOMS = [
  { id: 'suite', name: 'Suite', tag: 'Jacuzzi per due', guests: 2, specs: ['2 ospiti', '30 m²', 'Letto king size', 'Idromassaggio'], price: 100,
    cover: 'suite-idromassaggio',
    gallery: ['suite-idromassaggio', 'suite-bagno', 'suite-letto', 'suite-doccia', 'suite-angolo-aperitivo', 'suite-specchio', 'suite-terrazzo-privato', 'suite-terrazzo-salotto'],
    text: "La camera più scenografica di Milù: vasca idromassaggio per due persone con luci soffuse, angolo aperitivo, specchio da trucco luminoso e bagno in marmo azzurro e oro. Fuori, un terrazzo privato con cucina solo per voi.",
    features: ['Vasca idromassaggio per 2', 'Letto king size', 'Bagno privato', 'Doppio soffione in doccia', 'Terrazzo privato', 'Cucina', 'Smart TV e Netflix', 'Aria condizionata', 'Colazione inclusa'] },
  // Superfici di Deluxe, Familiare e Giardino non pubblicate: il titolare indica 35 m², la pianta catastale ≈ 26–29 m² lordi (vedi BRIEF).
  { id: 'deluxe', name: 'Camera Deluxe', tag: 'Velluto nero e oro', guests: 4, specs: ['Fino a 4 ospiti', 'King + divano letto', 'Doppio lavabo'], price: 70,
    cover: 'deluxe-letto',
    gallery: ['deluxe-letto', 'deluxe-bagno', 'deluxe-bagno-doppio-lavabo', 'deluxe-doccia', 'deluxe-salotto', 'deluxe-specchio'],
    text: "Testiera in velluto nero con profili oro, un angolo salotto e un bagno in marmo nero e oro con doppio lavabo, specchio retroilluminato e rubinetteria dorata. Spazio per quattro ospiti.",
    features: ['Fino a 4 ospiti', 'Letto king size e divano letto', 'Doppio lavabo', 'Doppio soffione in doccia', 'Angolo salotto', 'Ingresso indipendente', 'Smart TV e Netflix', 'Colazione inclusa'] },
  { id: 'familiare', name: 'Corallo', tag: 'Stanza familiare', guests: 4, specs: ['Fino a 4 ospiti', 'Matrimoniale + castello', 'Bagno privato'], price: 70,
    cover: 'familiare-letto',
    gallery: ['familiare-letto', 'familiare-bagno', 'familiare-lavabo', 'familiare-camera', 'familiare-castello', 'familiare-angolo-cottura', 'familiare-benvenuto'],
    text: "Carta da parati botanica, letto matrimoniale e letto a castello per i più piccoli, angolo cottura. Bagno privato in marmo rosa con doccia decorata.",
    features: ['Fino a 4 ospiti', 'Letto matrimoniale e letto a castello', 'Bagno privato', 'Angolo cottura', 'Ingresso indipendente', 'Smart TV e Netflix', 'Colazione inclusa'] },
  { id: 'giardino', name: 'Smeraldo', tag: 'Camera con giardino privato', guests: 3, specs: ['Fino a 3 ospiti', 'Matrimoniale + singolo', 'Cortile privato'], price: 70,
    cover: 'giardino-letto',
    gallery: ['giardino-letto', 'giardino-bagno', 'giardino-cortile', 'giardino-angolo', 'giardino-cucina'],
    text: "La più riservata: parete verde e carta da parati tropicale, cucina attrezzata, bagno con mosaico e un cortile privato affacciato sul verde.",
    features: ['Cortile privato', 'Cucina attrezzata', 'Bagno privato', 'Smart TV e Netflix', 'Colazione inclusa'] }
];

// Spazi comuni: si aprono dalla pianta con lo stesso foglio delle camere, senza prenotazione
const AREAS = [
  { id: 'terrazzo', area: true, name: 'Terrazzo comune', tag: 'Per tutte le camere', specs: ['Coperto', 'Sempre accessibile'],
    gallery: ['terrazzo-comune-alto', 'terrazzo-comune-tavolo', 'terrazzo-comune-salotto'],
    text: "Il terrazzo coperto all'ingresso, per tutti gli ospiti: tavolo e sedie in ferro battuto, un divanetto e due poltrone. Il posto per un caffè all'aperto e due chiacchiere la sera.",
    features: ['Coperto', 'Tavolo e sedie', 'Angolo relax', 'Per tutti gli ospiti'] },
  { id: 'ingresso', area: true, name: "L'ingresso", tag: 'Via Cimitero 44', specs: ['Cancello su strada', 'Vialetto e scala'],
    gallery: ['ingresso', 'ingresso-vialetto', 'ingresso-scala'],
    text: "Si entra dal cancello su via Cimitero e si percorre il vialetto fino alla scala che porta al terrazzo comune e alle camere.",
    features: ['Cancello su strada', 'Vialetto', 'Scala d\'accesso', 'Parcheggio gratuito'] }
];

// Descrizioni brevi delle foto, per chi usa un lettore di schermo (testo alternativo nelle gallerie)
const PHOTO_ALT = {
  'suite-idromassaggio': 'vasca idromassaggio tonda per due, con luci soffuse',
  'suite-bagno': 'bagno in marmo azzurro e oro con lavabo da appoggio',
  'suite-letto': 'letto king size con testiera bianca imbottita',
  'suite-doccia': 'box doccia del bagno',
  'suite-angolo-aperitivo': 'angolo aperitivo con tavolino a specchio e sgabelli in velluto',
  'suite-specchio': 'specchio da trucco con luci',
  'suite-terrazzo-privato': 'terrazzo privato con tavolino in mosaico',
  'suite-terrazzo-salotto': 'divanetto in rattan sul terrazzo privato',
  'deluxe-letto': 'letto king size con testiera in velluto nero e oro',
  'deluxe-bagno': 'bagno in marmo nero e oro',
  'deluxe-bagno-doppio-lavabo': 'doppio lavabo con rubinetteria dorata e specchio retroilluminato',
  'deluxe-doccia': 'bagno rivestito in marmo nero e oro, con finestra',
  'deluxe-salotto': 'angolo salotto con divano letto',
  'deluxe-specchio': 'specchio da trucco con luci e bollicine di benvenuto',
  'familiare-letto': 'letto matrimoniale in velluto rosa',
  'familiare-bagno': 'bagno in marmo rosa',
  'familiare-lavabo': 'lavabo sospeso del bagno in marmo rosa',
  'familiare-camera': 'la camera con carta da parati botanica',
  'familiare-castello': 'letto a castello per i più piccoli',
  'familiare-angolo-cottura': 'angolo cottura',
  'familiare-benvenuto': 'tavolo con il benvenuto: dolcetti, bollicine e fiori',
  'giardino-letto': 'letto matrimoniale davanti alla parete verde',
  'giardino-bagno': 'bagno con fascia a mosaico',
  'giardino-cortile': 'il cortile privato',
  'giardino-angolo': 'consolle dorata davanti alla carta da parati tropicale',
  'giardino-cucina': 'cucina con finestra ad arco',
  'terrazzo-comune-alto': "il terrazzo comune visto dall'alto, con il pergolato",
  'terrazzo-comune-tavolo': 'tavolo e sedie in ferro battuto bianco',
  'terrazzo-comune-salotto': 'angolo salotto del terrazzo comune',
  'ingresso': "il cancello d'ingresso su via Cimitero",
  'ingresso-vialetto': 'il vialetto dal cancello alla scala',
  'ingresso-scala': 'la scala in cotto che scende al terrazzo comune'
};

window.MILU_DATA = Object.freeze({ ROOMS, AREAS, PHOTO_ALT });
})();
