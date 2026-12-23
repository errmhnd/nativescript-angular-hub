export type RecipeCategory = 'Desayuno' | 'Almuerzo' | 'Cena' | 'Dulce' | 'Bebida'

export interface Recipe {
  id: string
  name: string
  category: RecipeCategory
  minutes: number
  servings: number
  featured: boolean
  summary: string
  ingredients: string[]
  steps: string[]
}
