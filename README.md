# Entrega: Formularios, Animaciones, Imágenes y Splash (NativeScript + Angular)

Este paquete contiene **archivos listos para copiar** dentro de un proyecto NativeScript Angular basado en
`@nativescript/template-drawer-navigation-ng`. Cumple con:
- ListView con plantilla anidada en **FlexboxLayout** (búsqueda).
- Navegación **Listado → Detalle** usando **RouterExtensions.navigate**.
- **Pull to refresh** para actualizar/agregar elementos.
- **Action dialog** para seleccionar categoría y modificar el objeto.
- **Toast** para notificaciones.
- **Two-way binding** `[(ngModel)]`.
- **Validador personalizado** con `@Directive` (mínimo de caracteres).
- **Gestos** (`longPress`) en un ícono/botón.
- **Animación** (`rotate`) en un ícono/botón.
- **Splash screen** personalizado para Android.

## 1) Requisitos previos
En la raíz de tu proyecto ya creado con el template drawer:
```bash
npm i @nativescript/pulltorefresh nativescript-toast
```
Registra el elemento del plugin:
```ts
// mobile/app/register-elements.ts
import { registerElement } from '@nativescript/angular';
registerElement('PullToRefresh', () => require('@nativescript/pulltorefresh').PullToRefresh);
```

## 2) Rutas
Agrega la ruta perezosa en `app/app-routing.module.ts`:
```ts
{ path: 'busqueda', loadChildren: () => import('./features/busqueda/busqueda.module').then(m => m.BusquedaModule) }
```

Añade una opción en el **side drawer** (por ejemplo, en el menú) que navegue a `/busqueda`:
```xml
<Label text="Búsqueda" nsRouterLink="/busqueda" class="drawer-item"></Label>
```

## 3) Copiar archivos de este paquete
Copia el contenido de `mobile/` en `tu-proyecto/mobile/` respetando rutas.
Incluye también `App_Resources` (splash de Android).

## 4) Ejecutar
```bash
ns run android    # o ns preview
```

## 5) Dónde está cada requerimiento
- **ListView + FlexboxLayout**: `busqueda-lista.component.html`
- **RouterExtensions.navigate**: `busqueda-lista.component.ts` (método `onItemTap`) y rutas en `busqueda-routing.module.ts`
- **Pull to refresh**: `busqueda-lista.component.html` (`<PullToRefresh>`) y `onRefresh()` en TS
- **Action dialog**: `cambiarCategoria()` en `busqueda-lista.component.ts`
- **Toast**: `toast()` en `busqueda-lista.component.ts`
- **[(ngModel)]**: campo de búsqueda en `busqueda-lista.component.html`
- **Validador @Directive**: `minlength.directive.ts` y su uso en el TextField
- **Gestos (longPress)**: `marcarFavorito()` (ícono estrella) en `busqueda-lista.component.html/.ts`
- **Animación (rotate)**: `animarIcono()` en `busqueda-lista.component.ts`
- **Splash Android**: `App_Resources/Android/.../splash_screen.xml` y `ic_custom.png`

¡Listo!
