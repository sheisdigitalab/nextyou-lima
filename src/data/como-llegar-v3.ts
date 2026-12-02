// «Cómo llegar» de /resultados-v3/: siempre Universidad, dos FP y Cursos, como en el prototipo.
// Parte de los mismos datos que la negra (no los cambia) y completa el segundo FP donde solo había uno.
// PENDIENTE CLIENTA: validar los segundos FP.
//  · Animación 3D: el segundo es la FP Audiovisual de «Creación de contenido» (mismo ciclo, mismos centros y precios).
//  · Ciberseguridad: la otra entrada habitual al curso de especialización (DAM o DAW). Aún sin centros.
import { comoLlegarV2, type CaminoV2 } from './como-llegar-v2';
import { comoLlegar, type Via } from './como-llegar';

const [aniUni, aniFp, aniCurso] = comoLlegarV2.animacion.vias;
const fpAudiovisual = comoLlegarV2.contenido.vias[1];

export const animacionV3: CaminoV2 = {
  ...comoLlegarV2.animacion,
  vias: [aniUni, { ...aniFp, titulo: 'FP Animación' }, fpAudiovisual, { ...aniCurso, titulo: 'Cursos' }],
};

const [cibUni, cibFp, ...cibResto] = comoLlegar.ciberseguridad;
const fpDesarrollo: Via = {
  ...cibFp,
  titulo: 'FP Desarrollo',
  oficial: 'Desarrollo de Aplicaciones (DAM o DAW) + curso de especialización en Ciberseguridad',
  frase: 'Haces un grado superior de desarrollo de aplicaciones (DAM o DAW) y después el curso de especialización en Ciberseguridad.',
  lugares: { cat: { cuesta: { valor: '360 € al año', nota: 'En instituto público' }, resto: 'Aún no tenemos los centros de este ciclo.' } },
};

export const ciberV3: Via[] = [cibUni, { ...cibFp, titulo: 'FP Sistemas' }, fpDesarrollo, ...cibResto];
