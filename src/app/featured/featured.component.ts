import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Recipe } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent implements OnInit {
  recipes: Recipe[] = []

  constructor(
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.recipes = this.recipeService.getFeatured()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  openRecipe(recipe: Recipe): void {
    this.routerExtensions.navigate(['/recipes', recipe.id])
  }
}
