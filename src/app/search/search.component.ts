import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Recipe } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  query = ''
  results: Recipe[] = []

  constructor(
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.results = this.recipeService.getAll()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onQueryChange(value: string): void {
    this.query = value
    this.results = this.recipeService.search(value)
  }

  openRecipe(recipe: Recipe): void {
    this.routerExtensions.navigate(['/recipes', recipe.id])
  }
}
