import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Recipe } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'RecipeList',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css'],
})
export class RecipeListComponent implements OnInit {
  recipes: Recipe[] = []
  platformNote = ''

  constructor(
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.recipes = this.recipeService.getAll()

    // Asignación exclusiva de Android: en iOS esta variable conserva el texto base.
    this.platformNote = 'Lista compartida para iOS y Android.'
    if (isAndroid) {
      this.platformNote = 'Android: las tarjetas usan el acento verde de esta plataforma.'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  openRecipe(recipe: Recipe): void {
    this.routerExtensions.navigate(['/recipes', recipe.id], {
      transition: { name: 'slide' },
    })
  }
}
