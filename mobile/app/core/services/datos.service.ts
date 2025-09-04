import { Injectable } from '@angular/core';

export interface Item {
  id: number;
  nombre: string;
  precio: number;
  categoria?: string;
  favorito?: boolean;
}

@Injectable({ providedIn: 'root' })
export class DatosService {
  private items: Item[] = [
    { id: 1, nombre: 'Café', precio: 45, categoria: 'Bebida' },
    { id: 2, nombre: 'Té', precio: 30, categoria: 'Bebida' },
    { id: 3, nombre: 'Jugo', precio: 25, categoria: 'Bebida' },
    { id: 4, nombre: 'Sandwich', precio: 65, categoria: 'Comida' },
  ];

  getAll(): Item[] {
    return [...this.items];
  }

  search(q: string): Item[] {
    const term = (q || '').toLowerCase().trim();
    if (!term) return this.getAll();
    return this.items.filter(i =>
      i.nombre.toLowerCase().includes(term) || (i.categoria || '').toLowerCase().includes(term)
    );
  }

  addRandom(): Item {
    const id = Math.floor(Math.random() * 10000);
    const base = ['Galleta', 'Pan', 'Refresco', 'Ensalada', 'Empanada'];
    const nombre = base[Math.floor(Math.random() * base.length)];
    const nuevo: Item = { id, nombre, precio: 10 + Math.floor(Math.random() * 90), categoria: 'Otro' };
    this.items.unshift(nuevo);
    return nuevo;
  }

  getById(id: number): Item | undefined {
    return this.items.find(i => i.id === id);
  }

  update(item: Item) {
    const idx = this.items.findIndex(i => i.id === item.id);
    if (idx >= 0) this.items[idx] = { ...item };
  }
}
