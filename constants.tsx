
import { Product, Exercise } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'FAES BASKETBALL – MÁSCARA DE DEFENSA VISUAL',
    category: 'Defensa Simulada',
    price: 59000,
    description: 'Herramienta de entrenamiento visual diseñada para simular una mano defensiva constante frente al jugador. Entrená la visión periférica, la toma de decisiones y el control bajo presión real.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800',
    details: [
      'Simulación visual de mano defensiva real',
      'Entrenamiento de visión periférica y foco',
      'Genera incomodidad visual constante',
      'Ideal para trabajo técnico individual y entrenadores'
    ]
  },
  {
    id: 'p2',
    name: 'Pack Entrenamiento Pro',
    category: 'Equipamiento',
    price: 199000,
    description: 'El combo definitivo para equipos. Incluye 4 Máscaras de Entrenamiento Visual y acceso a rutinas exclusivas.',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=600',
    details: [
      '4 Máscaras de Entrenamiento Visual',
      'Bolsa de transporte reforzada',
      'Guía de ejercicios impresa',
      'Descuento por volumen incluido'
    ]
  },
  {
    id: 'p3',
    name: 'Faes Training Bibs',
    category: 'Ropa',
    price: 15000,
    description: 'Pecheras de alta calidad para entrenamiento de situaciones reales.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=600',
    details: [
      'Tejido transpirable',
      'Colores de alta visibilidad',
      'Costuras reforzadas'
    ]
  }
];

export const EXERCISES: Exercise[] = [
  {
    id: 'e1',
    title: 'Catch & Shoot Contestado',
    difficulty: 'Intermedio',
    duration: '10 Min',
    category: 'Tiro',
    description: 'Simula la presión real del partido. Un compañero utiliza la Máscara Faes para obstruir la visión periférica durante la recepción y el tiro.',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=600'
  },
  {
    id: 'e2',
    title: 'Dribbling Bajo Presión',
    difficulty: 'Avanzado',
    duration: '15 Min',
    category: 'Manejo',
    description: 'Mantén el bote vivo mientras un compañero intenta tocar el balón, obligándote a usar tu brazo de protección con visión reducida.',
    image: 'https://images.unsplash.com/photo-1515443961218-15236788addd?q=80&w=600'
  },
  {
    id: 'e3',
    title: 'Visión de Túnel Break',
    difficulty: 'Principiante',
    duration: '20 Min',
    category: 'Tiro',
    description: 'Construye memoria muscular ignorando la distracción defensiva en tu visión periférica sin perder el objetivo.',
    image: 'https://images.unsplash.com/photo-1606103836293-0a063ee20566?q=80&w=600'
  }
];
