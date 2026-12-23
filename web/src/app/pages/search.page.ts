import { Component, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Recipe } from '../../../../shared/recipe.model';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-search-page',
  imports: [NgFor, NgIf, FormsModule, RouterLink],
  template: `
    <h1>Buscar</h1>
    <label class="search">
      <span>Nombre, ingrediente o categoría</span>
      <input [(ngModel)]="query" (ngModelChange)="onQuery($event)" placeholder="coco, frijol, café">
    </label>

    <p *ngIf="results.length === 0" class="empty">No hay coincidencias. Prueba con “coco”, “frijol” o “café”.</p>

    <div class="grid">
      <a *ngFor="let recipe of results" class="card" [routerLink]="['/recipes', recipe.id]">
        <strong>{{ recipe.name }}</strong>
        <span>{{ recipe.category }} · {{ recipe.minutes }} min</span>
      </a>
    </div>
  `,
  styles: [`
    .search { display: flex; flex-direction: column; gap: 6px; margin: 16px 0; }
    input {
      border: 1px solid #e4d5c3;
      border-radius: 12px;
      padding: 10px 12px;
      background: white;
    }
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
export class SearchPage {
  private readonly recipeService = inject(RecipeService);
  query = '';
  results: Recipe[] = this.recipeService.getAll();

  onQuery(value: string): void {
    this.results = this.recipeService.search(value);
  }
}
