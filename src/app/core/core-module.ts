import { NgModule, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusBarService } from './services/status-bar-service';
import { Capacitor } from '@capacitor/core';



@NgModule({
  declarations: [],
  providers: [StatusBarService],
  imports: [
    CommonModule
  ]
})
export class CoreModule  implements OnInit{

  constructor(private readonly statusBar:StatusBarService){
    this.ngOnInit();
  }

  async ngOnInit() {
    if (Capacitor.isNativePlatform()) {
      await this.statusBar.statusBar();
    }
  }

}
