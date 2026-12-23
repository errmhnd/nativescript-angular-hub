import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-recipes-page',
  imports: [NgFor, NgIf, RouterLink],
  template: `
    <p class="kicker">Cuaderno de cocina</p>
    <h1>Recetas de casa</h1>
    <p class="lead">Toca una receta para ver ingredientes y preparación.</p>

    <p *ngIf="recipes.length === 0" class="empty">Todavía no hay recetas en el cuaderno.</p>

    <div class="grid">
      <a *ngFor="let recipe of recipes" class="card" [routerLink]="['/recipes', recipe.id]">
        <strong>{{ recipe.name }}</strong>
        <span class="meta">{{ recipe.category }} · {{ recipe.minutes }} min · {{ recipe.servings }} porciones</span>
        <span>{{ recipe.summary }}</span>
      </a>
    </div>
  `,
  styles: [`
    .kicker { color: #c45c26; font-weight: 700; margin: 0; }
    h1 { margin: 6px 0; }
    .lead, .empty { color: #5c5146; }
    .grid { display: grid; gap: 12px; margin-top: 18px; }
    .card {
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: #fffaf3;
      border: 1px solid #e4d5c3;
      border-radius: 16px;
      padding: 16px;
      text-decoration: none;
    }
    .meta { color: #1f6b4a; font-size: 14px; }
  `],
})
export class RecipesPage {
  private readonly recipeService = inject(RecipeService);
  readonly recipes = this.recipeService.getAll();
}
