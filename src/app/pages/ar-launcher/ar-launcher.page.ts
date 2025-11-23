import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ar-launcher',
  templateUrl: './ar-launcher.page.html',
  styleUrls: ['./ar-launcher.page.scss'],
  standalone: false,
})
export class ArLauncherPage implements OnInit {

  load = true;

  constructor(private readonly router:Router) { }

  ngOnInit() {
    setTimeout(()=>{
      this.load = false;
    }, 2000);
  }

  close(){
    this.router.navigate(['/home']);
  }

}
