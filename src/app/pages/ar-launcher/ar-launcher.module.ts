import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ArLauncherPageRoutingModule } from './ar-launcher-routing.module';

import { ArLauncherPage } from './ar-launcher.page';
import { SharedModule } from 'src/app/shared/shared-module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ArLauncherPageRoutingModule,
    SharedModule
  ],
  declarations: [ArLauncherPage]
})
export class ArLauncherPageModule {}
