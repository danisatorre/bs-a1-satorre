export interface Actividad {
  id: string;
  nombre: string;
  descripcion: string;
  imagen: string;
  nivel: string;
  cuota: number;
  plazasLibres: number;
}

export interface Sesion {
  hora: string;
  dias: string[];
}

export interface Monitor {
  nombre: string;
  especialidad: string;
  foto: string;
  anios: number;
}

export interface Pregunta {
  id: string;
  pregunta: string;
  respuesta: string;
}

export const ACTIVIDADES: Actividad[] = [
  { id: 'futbol', nombre: 'Fútbol', descripcion: 'Entrenamientos por categorías desde benjamín hasta veteranos.', imagen: 'img/futbol.svg', nivel: 'Todos los niveles', cuota: 30, plazasLibres: 8 },
  { id: 'baloncesto', nombre: 'Baloncesto', descripcion: 'Equipos mixtos y liga local los fines de semana.', imagen: 'img/baloncesto.svg', nivel: 'Iniciación y medio', cuota: 28, plazasLibres: 5 },
  { id: 'natacion', nombre: 'Natación', descripcion: 'Cursos en la piscina climatizada municipal con grupos reducidos.', imagen: 'img/natacion.svg', nivel: 'Todos los niveles', cuota: 35, plazasLibres: 0 },
  { id: 'padel', nombre: 'Pádel', descripcion: 'Clases en pareja y torneos internos cada mes.', imagen: 'img/padel.svg', nivel: 'Iniciación', cuota: 40, plazasLibres: 3 },
  { id: 'yoga', nombre: 'Yoga', descripcion: 'Sesiones para mejorar la flexibilidad y reducir el estrés.', imagen: 'img/yoga.svg', nivel: 'Todos los niveles', cuota: 25, plazasLibres: 12 },
  { id: 'atletismo', nombre: 'Atletismo', descripcion: 'Preparación de carreras populares de 5 y 10 km.', imagen: 'img/atletismo.svg', nivel: 'Medio y avanzado', cuota: 22, plazasLibres: 6 },
];

export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export const HORARIO: Sesion[] = [
  { hora: '09:00', dias: ['Yoga', '', 'Yoga', '', 'Yoga', 'Pádel'] },
  { hora: '17:00', dias: ['Fútbol', 'Natación', 'Fútbol', 'Natación', 'Fútbol', 'Fútbol'] },
  { hora: '18:30', dias: ['Baloncesto', 'Pádel', 'Baloncesto', 'Pádel', 'Baloncesto', 'Natación'] },
  { hora: '20:00', dias: ['Atletismo', 'Yoga', 'Atletismo', 'Yoga', 'Atletismo', ''] },
];

export const MONITORES: Monitor[] = [
  { nombre: 'Laura Martínez', especialidad: 'Natación', foto: 'img/monitor1.svg', anios: 8 },
  { nombre: 'Javier Soler', especialidad: 'Fútbol', foto: 'img/monitor2.svg', anios: 12 },
  { nombre: 'Marta Ferrer', especialidad: 'Yoga', foto: 'img/monitor3.svg', anios: 5 },
  { nombre: 'Andrés Llorca', especialidad: 'Pádel y atletismo', foto: 'img/monitor4.svg', anios: 6 },
];

export const PREGUNTAS: Pregunta[] = [
  { id: 'inscripcion', pregunta: '¿Cómo me inscribo en una actividad?', respuesta: 'Puedes pasar por la oficina del club de lunes a viernes por la tarde o escribirnos al correo de contacto.' },
  { id: 'prueba', pregunta: '¿Puedo probar una clase antes de apuntarme?', respuesta: 'Sí, la primera clase de cualquier actividad es gratuita siempre que queden plazas.' },
  { id: 'material', pregunta: '¿Tengo que llevar mi propio material?', respuesta: 'Solo la ropa deportiva. Balones, palas y esterillas los pone el club.' },
  { id: 'descuentos', pregunta: '¿Hay descuentos para familias?', respuesta: 'A partir del segundo miembro de la familia la cuota tiene un 15 % de descuento.' },
];
