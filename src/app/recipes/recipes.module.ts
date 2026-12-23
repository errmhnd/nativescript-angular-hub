import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { RecipeDetailComponent } from './recipe-detail.component'
import { RecipeListComponent } from './recipe-list.component'
import { RecipesRoutingModule } from './recipes-routing.module'

@NgModule({
  imports: [NativeScriptCommonModule, RecipesRoutingModule],
  declarations: [RecipeListComponent, RecipeDetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class RecipesModule {}
