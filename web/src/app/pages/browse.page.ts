import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Recipe, RecipeCategory } from '../../../../shared/recipe.model';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-browse-page',
  imports: [NgFor, NgIf, RouterLink],
  template: `
    <h1>Categorías</h1>
    <div class="chips">
      <button
        *ngFor="let category of categories"
        type="button"
        [class.active]="category === selected"
        (click)="select(category)"
      >{{ category }}</button>
    </div>

    <p *ngIf="recipes.length === 0" class="empty">No hay recetas en esta categoría.</p>

    <div class="grid">
      <a *ngFor="let recipe of recipes" class="card" [routerLink]="['/recipes', recipe.id]">
        <strong>{{ recipe.name }}</strong>
        <span>{{ recipe.summary }}</span>
      </a>
    </div>
  `,
  styles: [`
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0; }
    button {
      border: 0;
      background: #efe4d4;
      border-radius: 999px;
      padding: 8px 12px;
    }
    button.active { background: #1f6b4a; color: white; }
    .grid { display: grid; gap: 12px; }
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
    .empty, .card span { color: #5c5146; }
  `],
})
export class BrowsePage {
  private readonly recipeService = inject(RecipeService);
  readonly categories = this.recipeService.getCategories();
  selected: RecipeCategory = this.categories[0];
  recipes: Recipe[] = this.recipeService.getByCategory(this.selected);

  select(category: RecipeCategory): void {
    this.selected = category;
    this.recipes = this.recipeService.getByCategory(category);
  }
}
