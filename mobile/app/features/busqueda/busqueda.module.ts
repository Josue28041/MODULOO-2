import { NgModule } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { BusquedaRoutingModule } from './busqueda-routing.module';
import { BusquedaListaComponent } from './busqueda-lista/busqueda-lista.component';
import { BusquedaDetalleComponent } from './busqueda-detalle/busqueda-detalle.component';
import { Minimo3Directive } from '../../validators/minlength.directive';

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, BusquedaRoutingModule],
  declarations: [BusquedaListaComponent, BusquedaDetalleComponent, Minimo3Directive],
})
export class BusquedaModule {}
