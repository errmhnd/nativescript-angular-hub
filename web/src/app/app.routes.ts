import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { RecipesPage } from './pages/recipes.page';
import { RecipeDetailPage } from './pages/recipe-detail.page';
import { BrowsePage } from './pages/browse.page';
import { SearchPage } from './pages/search.page';
import { FeaturedPage } from './pages/featured.page';
import { SettingsPage } from './pages/settings.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomePage },
  { path: 'recipes', component: RecipesPage },
  { path: 'recipes/:id', component: RecipeDetailPage },
  { path: 'browse', component: BrowsePage },
  { path: 'search', component: SearchPage },
  { path: 'featured', component: FeaturedPage },
  { path: 'settings', component: SettingsPage },
  { path: '**', redirectTo: 'home' },
];
