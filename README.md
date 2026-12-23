# Sabores de casa

Cuaderno de recetas de cocina hondureña con dos versiones que conviven en el mismo repositorio:

- **Móvil:** NativeScript + Angular, creado desde el template [`template-drawer-navigation-ng`](https://github.com/NativeScript/nativescript-app-templates/tree/main/packages/template-drawer-navigation-ng).
- **Web:** Angular, con el mismo catálogo y el mismo `RecipeService`.

La navegación móvil conserva el side drawer del template y el enrutador modularizado: cada sección del menú carga su propio módulo de feature.

## Qué incluye la evaluación

| Consigna | Dónde verla |
| --- | --- |
| Template con enrutador modularizado | `src/app/app-routing.module.ts` y los `*-routing.module.ts` de cada feature |
| Dos componentes nuevos | `src/app/recipes/recipe-list.component.ts` y `recipe-detail.component.ts` |
| Módulo de feature nuevo | `src/app/recipes/recipes.module.ts` |
| Submódulo de ruteo | `src/app/recipes/recipes-routing.module.ts` |
| Navegación en el side drawer | `src/app/app.component.html`, entrada **Recetas** |
| Servicio global por inyección | `src/app/core/recipe.service.ts` (`providedIn: 'root'` y `providers` de `AppModule`) |
| Vista con `ngFor` | listado de recetas, inicio, categorías, búsqueda y detalle |
| CSS con sobrecarga Android / iOS | `recipe-list.component.android.css` y `recipe-list.component.ios.css` |
| Ícono personalizado en `App_Resources` | iconos de lanzamiento y `res://sabores_mark` |
| Asignación solo en Android | `recipe-list.component.ts` y `home.component.ts`, con `isAndroid` |

El código compartido entre móvil y web está en `shared/` (modelo y catálogo) y en `src/app/core/recipe.service.ts`.

## Cómo correrlo

Hace falta Node.js 22.

### Web

```bash
npm install --prefix web
npm run start:web
```

La versión web queda en `http://127.0.0.1:43127`.

Para generar los archivos estáticos:

```bash
npm run build:web
```

### Móvil

```bash
npm install
ns run android
ns run ios
```

iOS solo se puede compilar en macOS. Android necesita el SDK y un emulador o dispositivo.

## Estructura

```
src/                 app móvil NativeScript
src/app/recipes/     feature nueva, con su módulo y su ruteo
shared/              modelo y catálogo usados por móvil y web
web/                 app Angular para el navegador
App_Resources/       iconos y recursos nativos
```
