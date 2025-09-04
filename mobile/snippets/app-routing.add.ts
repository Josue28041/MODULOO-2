// app/app-routing.module.ts → agregar:
{ path: 'busqueda', loadChildren: () => import('./features/busqueda/busqueda.module').then(m => m.BusquedaModule) }
