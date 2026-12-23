import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-featured-page',
  imports: [NgFor, RouterLink],
  template: `
    <h1>Destacadas</h1>
    <p class="lead">Las recetas que más se piden en la mesa de la casa.</p>
    <div class="grid">
      <a *ngFor="let recipe of recipes" class="card" [routerLink]="['/recipes', recipe.id]">
        <strong>{{ recipe.name }}</strong>
        <span>{{ recipe.summary }}</span>
      </a>
    </div>
  `,
  styles: [`
    .lead, .card span { color: #5c5146; }
    .grid { display: grid; gap: 12px; margin-top: 16px; }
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
  `],
})
export class FeaturedPage {
  private readonly recipeService = inject(RecipeService);
  readonly recipes = this.recipeService.getFeatured();
}
