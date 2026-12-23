import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, isAndroid } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Recipe } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  featured: Recipe[] = []
  welcome = 'Un cuaderno de cocina hondureña para consultar en el teléfono o en la web.'
  platformHint = ''

  constructor(
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.featured = this.recipeService.getFeatured()
    this.platformHint = 'Abre el menú para recorrer el cuaderno.'

    if (isAndroid) {
      this.platformHint = 'Estás en Android: el botón atrás del sistema cierra primero el detalle de una receta.'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  openRecipes(): void {
    this.routerExtensions.navigate(['/recipes'])
  }

  openRecipe(recipe: Recipe): void {
    this.routerExtensions.navigate(['/recipes', recipe.id])
  }
}
