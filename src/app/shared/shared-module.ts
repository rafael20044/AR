import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LauncherComponent } from './components/launcher/launcher.component';
import { IonicModule } from '@ionic/angular';



@NgModule({
  declarations: [LauncherComponent],
  imports: [
    CommonModule,
    IonicModule,
  ],
  exports: [LauncherComponent]
})
export class SharedModule { }
