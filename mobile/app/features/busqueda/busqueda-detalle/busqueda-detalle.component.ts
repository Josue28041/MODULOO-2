import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatosService, Item } from '../../core/services/datos.service';

@Component({
  selector: 'ns-busqueda-detalle',
  templateUrl: './busqueda-detalle.component.html',
  styleUrls: ['./busqueda-detalle.component.css']
})
export class BusquedaDetalleComponent implements OnInit {
  item?: Item;

  constructor(private route: ActivatedRoute, private datos: DatosService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id'] || 0);
    this.item = this.datos.getById(id);
  }
}
