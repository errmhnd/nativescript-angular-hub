import { Injectable } from '@angular/core'
import { RECIPE_CATALOG } from '../../../shared/recipe-catalog'
import { Recipe, RecipeCategory } from '../../../shared/recipe.model'

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private readonly recipes: Recipe[] = RECIPE_CATALOG

  getAll(): Recipe[] {
    return this.recipes
  }

  getFeatured(): Recipe[] {
    return this.recipes.filter((recipe) => recipe.featured)
  }

  getById(id: string): Recipe | undefined {
    return this.recipes.find((recipe) => recipe.id === id)
  }

  getCategories(): RecipeCategory[] {
    return Array.from(new Set(this.recipes.map((recipe) => recipe.category)))
  }

  getByCategory(category: RecipeCategory): Recipe[] {
    return this.recipes.filter((recipe) => recipe.category === category)
  }

  search(query: string): Recipe[] {
    const term = query.trim().toLowerCase()
    if (!term) {
      return this.recipes
    }

    return this.recipes.filter((recipe) => {
      const haystack = [recipe.name, recipe.summary, recipe.category, ...recipe.ingredients]
        .join(' ')
        .toLowerCase()
      return haystack.includes(term)
    })
  }
}
