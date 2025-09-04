import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Item, DatosService } from '../../core/services/datos.service';
import { action } from '@nativescript/core';
const Toast = require('nativescript-toast');

@Component({
  selector: 'ns-busqueda-lista',
  templateUrl: './busqueda-lista.component.html',
  styleUrls: ['./busqueda-lista.component.css', './busqueda-lista.android.css', './busqueda-lista.ios.css']
})
export class BusquedaListaComponent implements OnInit {
  q = '';
  resultados: Item[] = [];

  constructor(private router: RouterExtensions, private datos: DatosService) {}

  ngOnInit() {
    this.resultados = this.datos.getAll();
  }

  filtrar() {
    this.resultados = this.datos.search(this.q);
  }

  onItemTap(e: any) {
    const i = e.index;
    const item = this.resultados[i];
    this.router.navigate(['/busqueda', item.id]);
  }

  async cambiarCategoria(item: Item) {
    const opcion = await action({
      title: 'Selecciona categoría',
      cancelButtonText: 'Cancelar',
      actions: ['Comida', 'Bebida', 'Otro']
    });
    if (opcion && opcion !== 'Cancelar') {
      item.categoria = opcion;
      this.datos.update(item);
      Toast.makeText(`Categoría: ${opcion}`).show();
    }
  }

  onRefresh(ev: any) {
    setTimeout(() => {
      const nuevo = this.datos.addRandom();
      this.filtrar(); // respeta filtro si existe
      Toast.makeText(`Agregado: ${nuevo.nombre}`).show();
      ev.object.refreshing = false; // ocultar loader
    }, 800);
  }

  marcarFavorito(item: Item) {
    item.favorito = !item.favorito;
    this.datos.update(item);
    Toast.makeText(item.favorito ? 'Marcado favorito' : 'Favorito quitado').show();
  }

  animarIcono(args: any) {
    const view = args.object;
    view.animate({ rotate: 360, duration: 700 }).then(() => view.rotate = 0);
  }
}
