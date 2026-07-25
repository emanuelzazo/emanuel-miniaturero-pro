/**
 * Fuente única de contenido del portafolio.
 *
 * Aquí se editan títulos, nichos, categorías y textos. Sin métricas ni cifras:
 * el trabajo se enseña, no se cuantifica.
 */

// --- Miniaturas 16:9 ---
import avionDosMotores from '../assets/images/thumbs/avion-dos-motores.webp';
import islaSecreta from '../assets/images/thumbs/isla-secreta.webp';
import roboConJuguetes from '../assets/images/thumbs/robo-con-juguetes.webp';
import therians from '../assets/images/thumbs/therians.webp';
import protocoloSacrificio from '../assets/images/thumbs/protocolo-sacrificio.webp';
import worthIt from '../assets/images/thumbs/worth-it.webp';
import recordsMundiales from '../assets/images/thumbs/records-mundiales.webp';
import coheteExplosion from '../assets/images/thumbs/cohete-explosion.webp';
import coheteTrayectoria from '../assets/images/thumbs/cohete-trayectoria.webp';
import puenteHexagonal from '../assets/images/thumbs/puente-hexagonal.webp';
import escalerasRobot from '../assets/images/thumbs/escaleras-robot.webp';
import salaDatosIa from '../assets/images/thumbs/sala-datos-ia.webp';
import cuboDatosGlobal from '../assets/images/thumbs/cubo-datos-global.webp';
import brazosRoboticos from '../assets/images/thumbs/brazos-roboticos.webp';
import deepAnalysisCompetencia from '../assets/images/thumbs/deep-analysis-competencia.webp';
import deepAnalysisMesa from '../assets/images/thumbs/deep-analysis-mesa.webp';
import customerRetention from '../assets/images/thumbs/customer-retention.webp';

// --- Verticales 9:16 (Shorts / Reels) ---
import vCuboDatos from '../assets/images/thumbs/v-cubo-datos.webp';
import vPantallaCurva from '../assets/images/thumbs/v-pantalla-curva.webp';
import vBrazoRobotico from '../assets/images/thumbs/v-brazo-robotico.webp';
import vPanelesFlotantes from '../assets/images/thumbs/v-paneles-flotantes.webp';
import vSiluetaDatos from '../assets/images/thumbs/v-silueta-datos.webp';
import vCiudadNeon from '../assets/images/thumbs/v-ciudad-neon.webp';
import vEsferaCerebro from '../assets/images/thumbs/v-esfera-cerebro.webp';
import vManoHolograma from '../assets/images/thumbs/v-mano-holograma.webp';
import vManoRobotCerebro from '../assets/images/thumbs/v-mano-robot-cerebro.webp';

// --- Branding & gráfica ---
import theParkLogo from '../assets/images/design/the-park-us-logo.webp';
import fotoPark1 from '../assets/images/design/foto-park-logo1.webp';
import fotoPark14 from '../assets/images/design/foto-park-logo14.webp';
import fotoPark18 from '../assets/images/design/foto-park-logo18.webp';
import fotoPark19 from '../assets/images/design/foto-park-logo19.webp';
import fotoPark21 from '../assets/images/design/foto-park-logo21.webp';
import fotoPark23 from '../assets/images/design/foto-park-logo23.webp';
import fotoPark25 from '../assets/images/design/foto-park-logo25.webp';
import kent1 from '../assets/images/design/kent1.webp';
import kent2 from '../assets/images/design/kent2.webp';
import kent3 from '../assets/images/design/kent3.webp';
import naifChef1 from '../assets/images/design/naif-chef1.webp';
import naifChef2 from '../assets/images/design/naif-chef2.webp';
import naifChef3 from '../assets/images/design/naif-chef-3.webp';
import olympusGym from '../assets/images/design/olympus-gym.webp';
import olympusGym2 from '../assets/images/design/olympus-gym-2.webp';
import logoAvodah from '../assets/images/design/logo-avodah.webp';
import lupaEncargos from '../assets/images/design/lupa-encargos.webp';
import tehilah from '../assets/images/design/tehilah.webp';
import cartelTehillah from '../assets/images/design/cartel-tehillah-noche-de-adoracion.webp';
import cartelPentecostes from '../assets/images/design/cartel-pentecostes.webp';
import tallerJovenes from '../assets/images/design/taller-para-jovnes.webp';
import flyerVamosPaCuba from '../assets/images/design/flyer-vamos-pa-cuba2.webp';
import flyer2 from '../assets/images/design/flyer-2.webp';
import enviar2 from '../assets/images/design/enviar-2.webp';
import tpExperience from '../assets/images/design/tp-experience.webp';
import tarjetasTocarPronto from '../assets/images/design/tarjetas-tocar-pronto2.webp';

// --- Comparativas: antes (amateur) vs. después (pro) ---
import avionAntes from '../assets/images/compare/avion-antes.webp';
import epsteinAntes from '../assets/images/compare/epstein-antes.webp';
import theriansAntes from '../assets/images/compare/therians-antes.webp';
import roboAntes from '../assets/images/compare/robo-antes.webp';

// --- Animaciones de logo ---
import lupaVideo from '../assets/videos/lupa.mp4';
import lupaPoster from '../assets/videos/lupa-poster.webp';
import mcklaussVideo from '../assets/videos/mcklauss-us.mp4';
import mcklaussPoster from '../assets/videos/mcklauss-us-poster.webp';
import gabyVideo from '../assets/videos/gaby-nails.mp4';
import gabyPoster from '../assets/videos/gaby-nails-poster.webp';
import yomilVideo from '../assets/videos/open-mind-yomil.mp4';
import yomilPoster from '../assets/videos/open-mind-yomil-poster.webp';
import campVideo from '../assets/videos/camp-2024.mp4';
import campPoster from '../assets/videos/camp-2024-poster.webp';
import posterVideo from '../assets/videos/poster-animado.mp4';
import posterPoster from '../assets/videos/poster-animado-poster.webp';
import reelVideo from '../assets/videos/reel-marcas.mp4';
import reelPoster from '../assets/videos/reel-marcas-poster.webp';

export const DRIVE_DISENO = 'https://drive.google.com/drive/folders/1R1WAlxKwqij_inNV5L0bmCc6HJxkmvR4';
export const DRIVE_ANIMACIONES = 'https://drive.google.com/drive/folders/1n2su33wrpuGQl4uYsU7MC80Ys-6g_jPt';
export const WHATSAPP = 'https://wa.me/5356699599';

export type Categoria = 'Virales' | 'Documental' | 'Tech & IA' | 'Verticales' | 'Branding';

export const CATEGORIAS: Categoria[] = ['Virales', 'Documental', 'Tech & IA', 'Verticales', 'Branding'];

export interface Pieza {
  id: string;
  titulo: string;
  nicho: string;
  categoria: Categoria;
  image: string;
  /** Relación de aspecto de la pieza dentro de la galería. */
  ratio: '16/9' | '9/16' | '4/5';
}

export const piezas: Pieza[] = [
  { id: 'avion', titulo: 'The Plane That Lost Both Engines', nicho: 'Aviación · Storytelling', categoria: 'Documental', image: avionDosMotores, ratio: '16/9' },
  { id: 'isla', titulo: "Epstein's Secret Island", nicho: 'True crime', categoria: 'Virales', image: islaSecreta, ratio: '16/9' },
  { id: 'robo', titulo: 'They Robbed a Bank With Toys', nicho: 'Crimen · Historia', categoria: 'Virales', image: roboConJuguetes, ratio: '16/9' },
  { id: 'therians', titulo: 'Therians Exposed', nicho: 'Cultura de internet', categoria: 'Virales', image: therians, ratio: '16/9' },
  { id: 'sacrificio', titulo: 'They Chose to Kill', nicho: 'Thriller social', categoria: 'Virales', image: protocoloSacrificio, ratio: '16/9' },
  { id: 'worth-it', titulo: 'Worth It?', nicho: 'Documental bélico', categoria: 'Virales', image: worthIt, ratio: '16/9' },
  { id: 'records', titulo: 'Los Mayores Récords', nicho: 'Entretenimiento', categoria: 'Documental', image: recordsMundiales, ratio: '16/9' },
  { id: 'cohete-explosion', titulo: 'El Lanzamiento Que Falló', nicho: 'Ciencia · Espacio', categoria: 'Documental', image: coheteExplosion, ratio: '16/9' },
  { id: 'cohete-trayectoria', titulo: 'Trayectoria Imposible', nicho: 'Ciencia · Espacio', categoria: 'Documental', image: coheteTrayectoria, ratio: '16/9' },
  { id: 'puente', titulo: 'El Salto de la IA', nicho: 'Tecnología', categoria: 'Tech & IA', image: puenteHexagonal, ratio: '16/9' },
  { id: 'escaleras', titulo: 'Un Paso por Delante', nicho: 'Tecnología', categoria: 'Tech & IA', image: escalerasRobot, ratio: '16/9' },
  { id: 'sala-datos', titulo: 'Data Room', nicho: 'SaaS · B2B', categoria: 'Tech & IA', image: salaDatosIa, ratio: '16/9' },
  { id: 'cubo-datos', titulo: 'Global Intelligence', nicho: 'SaaS · B2B', categoria: 'Tech & IA', image: cuboDatosGlobal, ratio: '16/9' },
  { id: 'brazos', titulo: 'Automatización Total', nicho: 'Industria 4.0', categoria: 'Tech & IA', image: brazosRoboticos, ratio: '16/9' },
  { id: 'deep-competencia', titulo: 'Deep Analysis — Competidores', nicho: 'Marketing · Data', categoria: 'Tech & IA', image: deepAnalysisCompetencia, ratio: '16/9' },
  { id: 'deep-mesa', titulo: 'Deep Analysis — Mesa de Control', nicho: 'Marketing · Data', categoria: 'Tech & IA', image: deepAnalysisMesa, ratio: '16/9' },
  { id: 'retention', titulo: 'Customer Retention', nicho: 'Negocios', categoria: 'Tech & IA', image: customerRetention, ratio: '16/9' },

  { id: 'v-cubo', titulo: 'Data Cube', nicho: 'Short vertical', categoria: 'Verticales', image: vCuboDatos, ratio: '9/16' },
  { id: 'v-curva', titulo: 'Control Room', nicho: 'Short vertical', categoria: 'Verticales', image: vPantallaCurva, ratio: '9/16' },
  { id: 'v-brazo', titulo: 'Robotic Arm', nicho: 'Short vertical', categoria: 'Verticales', image: vBrazoRobotico, ratio: '9/16' },
  { id: 'v-paneles', titulo: 'Floating Panels', nicho: 'Short vertical', categoria: 'Verticales', image: vPanelesFlotantes, ratio: '9/16' },
  { id: 'v-silueta', titulo: 'The Analyst', nicho: 'Short vertical', categoria: 'Verticales', image: vSiluetaDatos, ratio: '9/16' },
  { id: 'v-ciudad', titulo: 'Neon City', nicho: 'Short vertical', categoria: 'Verticales', image: vCiudadNeon, ratio: '9/16' },
  { id: 'v-cerebro', titulo: 'Neural Core', nicho: 'Short vertical', categoria: 'Verticales', image: vEsferaCerebro, ratio: '9/16' },
  { id: 'v-mano', titulo: 'Touch the Data', nicho: 'Short vertical', categoria: 'Verticales', image: vManoHolograma, ratio: '9/16' },
  { id: 'v-robot-cerebro', titulo: 'Machine Mind', nicho: 'Short vertical', categoria: 'Verticales', image: vManoRobotCerebro, ratio: '9/16' },

  { id: 'park-logo', titulo: 'The Park US — Logotipo', nicho: 'Identidad de marca', categoria: 'Branding', image: theParkLogo, ratio: '16/9' },
  { id: 'park-1', titulo: 'Foto Park — Campaña 01', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark1, ratio: '4/5' },
  { id: 'park-14', titulo: 'Foto Park — Campaña 02', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark14, ratio: '4/5' },
  { id: 'park-18', titulo: 'Foto Park — Campaña 03', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark18, ratio: '4/5' },
  { id: 'park-19', titulo: 'Foto Park — Campaña 04', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark19, ratio: '4/5' },
  { id: 'park-21', titulo: 'Foto Park — Campaña 05', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark21, ratio: '4/5' },
  { id: 'park-23', titulo: 'Foto Park — Campaña 06', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark23, ratio: '4/5' },
  { id: 'park-25', titulo: 'Foto Park — Campaña 07', nicho: 'Identidad de marca', categoria: 'Branding', image: fotoPark25, ratio: '4/5' },
  { id: 'kent-1', titulo: 'Kent — Pieza 01', nicho: 'Gráfica de marca', categoria: 'Branding', image: kent1, ratio: '4/5' },
  { id: 'kent-2', titulo: 'Kent — Pieza 02', nicho: 'Gráfica de marca', categoria: 'Branding', image: kent2, ratio: '4/5' },
  { id: 'kent-3', titulo: 'Kent — Pieza 03', nicho: 'Gráfica de marca', categoria: 'Branding', image: kent3, ratio: '4/5' },
  { id: 'naif-1', titulo: 'Naif Chef — Identidad', nicho: 'Restauración', categoria: 'Branding', image: naifChef1, ratio: '4/5' },
  { id: 'naif-2', titulo: 'Naif Chef — Aplicaciones', nicho: 'Restauración', categoria: 'Branding', image: naifChef2, ratio: '4/5' },
  { id: 'naif-3', titulo: 'Naif Chef — Packaging', nicho: 'Restauración', categoria: 'Branding', image: naifChef3, ratio: '4/5' },
  { id: 'olympus-1', titulo: 'Olympus Gym — Identidad', nicho: 'Fitness', categoria: 'Branding', image: olympusGym, ratio: '4/5' },
  { id: 'olympus-2', titulo: 'Olympus Gym — Aplicaciones', nicho: 'Fitness', categoria: 'Branding', image: olympusGym2, ratio: '4/5' },
  { id: 'avodah', titulo: 'Avodah — Logotipo', nicho: 'Identidad de marca', categoria: 'Branding', image: logoAvodah, ratio: '4/5' },
  { id: 'lupa', titulo: 'LuPa Encargos — Marca', nicho: 'Logística', categoria: 'Branding', image: lupaEncargos, ratio: '4/5' },
  { id: 'tehilah', titulo: 'Tehillah — Identidad', nicho: 'Eventos', categoria: 'Branding', image: tehilah, ratio: '4/5' },
  { id: 'cartel-tehillah', titulo: 'Tehillah — Noche de Adoración', nicho: 'Cartelería', categoria: 'Branding', image: cartelTehillah, ratio: '4/5' },
  { id: 'pentecostes', titulo: 'Pentecostés — Cartel', nicho: 'Cartelería', categoria: 'Branding', image: cartelPentecostes, ratio: '4/5' },
  { id: 'taller', titulo: 'Taller para Jóvenes', nicho: 'Cartelería', categoria: 'Branding', image: tallerJovenes, ratio: '4/5' },
  { id: 'cuba', titulo: 'Vamos Pa Cuba — Flyer', nicho: 'Eventos', categoria: 'Branding', image: flyerVamosPaCuba, ratio: '4/5' },
  { id: 'flyer-2', titulo: 'Flyer promocional', nicho: 'Eventos', categoria: 'Branding', image: flyer2, ratio: '4/5' },
  { id: 'enviar', titulo: 'Campaña de envíos', nicho: 'Retail', categoria: 'Branding', image: enviar2, ratio: '4/5' },
  { id: 'tp-experience', titulo: 'TP Experience', nicho: 'Producto digital', categoria: 'Branding', image: tpExperience, ratio: '4/5' },
  { id: 'tarjetas-tp', titulo: 'Tocar Pronto — Tarjetas', nicho: 'Papelería', categoria: 'Branding', image: tarjetasTocarPronto, ratio: '4/5' },
];

export interface Comparativa {
  id: string;
  /** Título tal y como aparecería en YouTube. */
  tituloVideo: string;
  /** Etiqueta del caso, para el selector. */
  etiqueta: string;
  antes: string;
  /** Rótulo amateur que se dibuja encima de la versión mala. */
  antesTexto: string;
  despues: string;
  /** Qué falla en la versión amateur. */
  problemas: string[];
  /** Qué resuelve la versión diseñada. */
  porQue: string[];
}

export const comparativas: Comparativa[] = [
  {
    id: 'avion',
    tituloVideo: 'El avión que perdió los dos motores en pleno vuelo',
    etiqueta: 'Aviación',
    antes: avionAntes,
    antesTexto: 'el avion que perdio los dos motores | video completo 2025',
    despues: avionDosMotores,
    problemas: [
      'Captura sin recortar, con bandas negras a los lados.',
      'Color apagado: se funde con el fondo oscuro del feed.',
      'El título se repite dentro de la imagen, en cuerpo pequeño y sin contorno.',
    ],
    porQue: [
      'La cara se recorta y se agranda: la emoción se lee incluso en miniatura.',
      'Composición partida — piloto a la izquierda, avión en llamas a la derecha.',
      'Rotulación con contorno negro y acento amarillo sobre la palabra clave.',
    ],
  },
  {
    id: 'isla',
    tituloVideo: 'La isla secreta de Epstein: lo que nunca se contó',
    etiqueta: 'True crime',
    antes: epsteinAntes,
    antesTexto: 'documental isla privada - parte 1 (subtitulado)',
    despues: islaSecreta,
    problemas: [
      'Un solo plano, sin contexto de lo que promete el título.',
      'Contraste plano: todo pesa lo mismo y nada guía la mirada.',
      'Texto tipo pie de foto, imposible de leer a tamaño real.',
    ],
    porQue: [
      'Contraste de temperatura: retrato frío contra isla cálida e iluminada.',
      'Jerarquía en tres líneas, con "SECRET" en amarillo como ancla visual.',
      'Fondo limpio detrás del texto — cero ruido compitiendo con el titular.',
    ],
  },
  {
    id: 'therians',
    tituloVideo: 'Therians: la subcultura que YouTube no entiende',
    etiqueta: 'Cultura de internet',
    antes: theriansAntes,
    antesTexto: 'therians explicado video nuevo',
    despues: therians,
    problemas: [
      'La imagen no explica el tema: podría ser cualquier vídeo.',
      'Sujeto centrado y pequeño, sin recorte ni separación del fondo.',
      'Rótulo en minúsculas, sin peso ni contraste.',
    ],
    porQue: [
      'Split simétrico humano / lobo: el concepto se entiende sin leer nada.',
      'Miradas a cámara en ambos lados, sostenidas por una luz dura y direccional.',
      'Dos palabras. Ni una más.',
    ],
  },
  {
    id: 'robo',
    tituloVideo: 'Robaron un banco con pistolas de juguete',
    etiqueta: 'Casos reales',
    antes: roboAntes,
    antesTexto: 'robo de banco con juguetes - noticias',
    despues: roboConJuguetes,
    problemas: [
      'Escena estática: no se ve ni el robo ni el gancho de la historia.',
      'Grano y compresión de una imagen reescalada sin cuidado.',
      'El texto cae sobre la zona más ruidosa de la imagen.',
    ],
    porQue: [
      'Escena con acción real: rehenes, asalto y bóveda en un solo golpe de vista.',
      'Luz cálida dorada que separa el sujeto del fondo oscuro.',
      'El titular vive en la zona muerta superior, nunca sobre las caras.',
    ],
  },
];

export interface Animacion {
  id: string;
  titulo: string;
  cliente: string;
  video: string;
  poster: string;
}

export const animaciones: Animacion[] = [
  { id: 'yomil', titulo: 'Open Mind', cliente: 'Yomil', video: yomilVideo, poster: yomilPoster },
  { id: 'lupa', titulo: 'LuPa Encargos', cliente: 'LuPa', video: lupaVideo, poster: lupaPoster },
  { id: 'mcklauss', titulo: 'McKlauss US', cliente: 'McKlauss', video: mcklaussVideo, poster: mcklaussPoster },
  { id: 'gaby', titulo: 'Gaby Nails', cliente: 'Gaby Nails', video: gabyVideo, poster: gabyPoster },
  { id: 'camp', titulo: 'Camp 2024', cliente: 'Camp', video: campVideo, poster: campPoster },
  { id: 'poster', titulo: 'Póster animado', cliente: 'Proyecto propio', video: posterVideo, poster: posterPoster },
  { id: 'reel', titulo: 'Reel de marcas', cliente: 'Varios', video: reelVideo, poster: reelPoster },
];

/** Miniaturas usadas en el marquee del hero. */
export const destacadas = [
  islaSecreta,
  avionDosMotores,
  roboConJuguetes,
  therians,
  protocoloSacrificio,
  worthIt,
  recordsMundiales,
  coheteExplosion,
  puenteHexagonal,
  deepAnalysisMesa,
];
