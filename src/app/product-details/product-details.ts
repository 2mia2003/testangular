 
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { produits } from '../product-list/product-list';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  id!: number;
  produitSelectionne: any = null;

  constructor(private route: ActivatedRoute, private router: Router) {

    const param = this.route.snapshot.paramMap.get('id');
    this.id = param ? Number(param) : 0;

    for (let p of produits) {
      if (p.id === this.id) {
        this.produitSelectionne = p;
        break;
      }
    }
  }

  retourListe() {
    this.router.navigate(['/product-list']);
  }
}
