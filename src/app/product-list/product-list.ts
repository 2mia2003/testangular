 import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AddProduct } from "../add-product/add-product";

 
export const produits = [
  { id: 1, name: 'Produit 1', price: 100 , date : '2023-10-01' },
  { id: 2, name: 'Produit 2', price: 200 , date : '2023-10-01' },
  { id: 3, name: 'Produit 3', price: 300 , date : '2023-10-01' },
  { id: 4, name: 'Produit 4', price: 400 , date : '2023-10-01' },
];

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AddProduct],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

   
  products = produits;
  ajouterProduit(p: any) {
    this.products.push(p);
  }
  constructor(private router:Router) {}
}
