 import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.html',
})
export class AddProduct {

  id: any = null;
  nom = "";
  prix: any = null;
  date = "";

  @Output() produitAjoute = new EventEmitter();  

  ajouter() {
    const p = {
      id: this.id,
      name: this.nom,
      price: this.prix,
      date: this.date
    };

    this.produitAjoute.emit(p);

     
    this.id = null;
    this.nom = "";
    this.prix = null;
    this.date = "";
  }
}
