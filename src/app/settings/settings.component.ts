import { Component, OnInit } from '@angular/core'
import { Application, Device, isAndroid, isIOS } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { RecipeService } from '../core/recipe.service'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  recipeCount = 0
  platform = 'desconocida'
  deviceLabel = ''

  constructor(private recipeService: RecipeService) {}

  ngOnInit(): void {
    this.recipeCount = this.recipeService.getAll().length
    this.platform = isAndroid ? 'Android' : isIOS ? 'iOS' : Device.os
    this.deviceLabel = Device.model || 'Dispositivo móvil'
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
