import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Recipe } from '../../../../shared/recipe.model';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-recipe-detail-page',
  imports: [NgFor, NgIf, RouterLink],
  template: `
    <a routerLink="/recipes" class="back">Volver a recetas</a>

    <section *ngIf="missing" class="empty">
      <h1>No encontramos esa receta</h1>
      <p>Puede que el enlace esté incompleto o que la receta ya no esté en el cuaderno.</p>
    </section>

    <article *ngIf="recipe">
      <p class="kicker">{{ recipe.category }}</p>
      <h1>{{ recipe.name }}</h1>
      <p class="meta">{{ recipe.minutes }} min · {{ recipe.servings }} porciones</p>
      <p>{{ recipe.summary }}</p>

      <h2>Ingredientes</h2>
      <ul>
        <li *ngFor="let ingredient of recipe.ingredients">{{ ingredient }}</li>
      </ul>

      <h2>Preparación</h2>
      <ol>
        <li *ngFor="let step of recipe.steps">{{ step }}</li>
      </ol>
    </article>
  `,
  styles: [`
    .back { color: #c45c26; text-decoration: none; font-weight: 700; }
    .kicker { color: #c45c26; font-weight: 700; margin: 16px 0 0; }
    h1 { margin: 6px 0; }
    .meta, .empty p { color: #5c5146; }
    li { margin: 6px 0; }
  `],
})
export class RecipeDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly recipeService = inject(RecipeService);
  readonly recipe: Recipe | undefined = this.recipeService.getById(this.route.snapshot.paramMap.get('id') ?? '');
  readonly missing = !this.recipe;
}
