// Approved course evidence shown on the home page. Sources are in specification/ASSET-REGISTER.md.
import logo from '../assets/trabajos/pausa-cafe/logo.webp';
import cartel from '../assets/trabajos/pausa-cafe/cartel.webp';
import landing from '../assets/trabajos/pausa-cafe/landing.webp';
import clip from '../assets/trabajos/pausa-cafe/clip-espresso-poster.webp';
import planoT01 from '../assets/trabajos/error-404/plano-t01.webp';
import planoT05 from '../assets/trabajos/error-404/plano-t05.webp';
import planoT06 from '../assets/trabajos/error-404/plano-t06.webp';
import anuncio1 from '../assets/trabajos/anuncio-de-boligrafos/fotograma-1.webp';
import anuncio2 from '../assets/trabajos/anuncio-de-boligrafos/fotograma-2.webp';
import apertura from '../assets/trabajos/videocurriculum/fotograma-apertura.webp';
import cierre from '../assets/trabajos/videocurriculum/fotograma-cierre.webp';

export const piezas = {
  logo: { image: logo, contain: true, matte: '#f9efde' },
  cartel: { image: cartel, position: '50% 20%' },
  landing: { image: landing, position: '72% 50%' },
  clip: { image: clip },
  planoT01: { image: planoT01, position: '50% 30%' },
  planoT05: { image: planoT05, position: '50% 35%' },
  planoT06: { image: planoT06, position: '50% 16%' },
  anuncio1: { image: anuncio1, position: '50% 22%' },
  anuncio2: { image: anuncio2, position: '50% 22%' },
  apertura: { image: apertura },
  cierre: { image: cierre },
};
