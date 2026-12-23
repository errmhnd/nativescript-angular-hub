import { Component, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../../../src/app/core/recipe.service';

@Component({
  selector: 'app-home-page',
  imports: [NgFor, RouterLink],
  template: `
    <section class="hero">
      <p class="kicker">Versión web</p>
      <h1>Sabores de casa</h1>
      <p>El mismo cuaderno de recetas de la app móvil, con el catálogo y el servicio compartidos.</p>
      <a routerLink="/recipes" class="cta">Ver todas las recetas</a>
    </section>

    <h2>Para empezar hoy</h2>
    <div class="grid">
      <a *ngFor="let recipe of featured" class="card" [routerLink]="['/recipes', recipe.id]">
        <strong>{{ recipe.name }}</strong>
        <span>{{ recipe.summary }}</span>
      </a>
    </div>
  `,
  styles: [`
    .hero { margin-bottom: 28px; }
    .kicker { color: #c45c26; font-weight: 700; margin: 0 0 8px; }
    h1 { margin: 0 0 8px; font-size: 2.2rem; }
    h2 { margin: 0 0 12px; }
    .cta {
      display: inline-block;
      margin-top: 12px;
      background: #c45c26;
      color: white;
      text-decoration: none;
      padding: 10px 16px;
      border-radius: 999px;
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
    .card span { color: #5c5146; }
  `],
})
export class HomePage {
  private readonly recipes = inject(RecipeService);
  readonly featured = this.recipes.getFeatured();
}
