import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class Products {

  private products: Product[] = [
    {
      id: 1,
      nombre: 'Jabón facial',
      descripcion: 'Jabón facial para piel grasa',
      precio: 2500,
      imagen: '/img/img1.jpg'
    },
    {
      id: 2,
      nombre: 'Crema hidratante',
      descripcion: 'Crema ligera para todo tipo de piel',
      precio: 4500,
      imagen: '/img/img2.jpg'
    }
  ];

  constructor() {}

  getProducts(): Product[] {
    return this.products;
  }
}
