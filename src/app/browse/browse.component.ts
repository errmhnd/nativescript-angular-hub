import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Recipe, RecipeCategory } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  categories: RecipeCategory[] = []
  selected: RecipeCategory | null = null
  recipes: Recipe[] = []

  constructor(
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.categories = this.recipeService.getCategories()
    this.selectCategory(this.categories[0])
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  selectCategory(category: RecipeCategory): void {
    this.selected = category
    this.recipes = this.recipeService.getByCategory(category)
  }

  openRecipe(recipe: Recipe): void {
    this.routerExtensions.navigate(['/recipes', recipe.id])
  }
}
