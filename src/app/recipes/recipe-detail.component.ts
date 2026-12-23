import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Recipe } from '../../../shared/recipe.model'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'RecipeDetail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.css'],
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | undefined
  missing = false

  constructor(
    private route: ActivatedRoute,
    private recipeService: RecipeService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id']
    this.recipe = this.recipeService.getById(id)
    this.missing = !this.recipe
  }

  goBack(): void {
    this.routerExtensions.backToPreviousPage()
  }
}
