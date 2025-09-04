import { NgModule } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { Routes } from '@angular/router';
import { BusquedaListaComponent } from './busqueda-lista/busqueda-lista.component';
import { BusquedaDetalleComponent } from './busqueda-detalle/busqueda-detalle.component';

const routes: Routes = [
  { path: '', component: BusquedaListaComponent },
  { path: ':id', component: BusquedaDetalleComponent },
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class BusquedaRoutingModule {}
