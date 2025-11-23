import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-launcher',
  templateUrl: './launcher.component.html',
  styleUrls: ['./launcher.component.scss'],
  standalone: false,
})
export class LauncherComponent  implements OnInit {

  iframeUrl!: SafeResourceUrl;
  loaded = false;

  constructor(private readonly sanitizar:DomSanitizer) { }

  ngOnInit() {
    const TARGETS = ['t1', 't2', 't3'];
    const URL = `assets/scene/scene.html?targets=${TARGETS.join(',')}`;
    this.iframeUrl = this.sanitizar.bypassSecurityTrustResourceUrl(URL);
  }


}
