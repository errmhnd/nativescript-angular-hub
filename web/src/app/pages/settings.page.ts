import { Component, inject } from '@angular/core';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-settings-page',
  template: `
    <h1>Ajustes</h1>
    <p>Esta es la versión web de Sabores de casa. La app móvil usa NativeScript con Angular y el mismo servicio de recetas.</p>
    <ul>
      <li>Recetas cargadas: {{ recipeCount }}</li>
      <li>Plataforma: navegador</li>
      <li>Navegación: menú lateral equivalente al side drawer móvil</li>
    </ul>
  `,
  styles: [`
    p, li { color: #5c5146; }
    li { margin: 8px 0; }
  `],
})
export class SettingsPage {
  private readonly recipeService = inject(RecipeService);
  readonly recipeCount = this.recipeService.getAll().length;
}
