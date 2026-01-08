import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  Titre : string = "Bienvenue sur la page d'accueil";
  constructor(private router:Router) {}

  aller() {
    this.router.navigate(['/product-list']);
  }
  go() {
    this.router.navigate(['/liste-articles']);
  }
}
