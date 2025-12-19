
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  details: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Exercise {
  id: string;
  title: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  duration: string;
  description: string;
  category: 'Tiro' | 'Manejo' | 'Defensa';
  image: string;
}
