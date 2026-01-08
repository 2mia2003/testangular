import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email : string = "";
  password : string = "";
  message : string = "";
  chiffre : string= "1234567890";
  CaratéreSpecial : string = "!@#$%^&*()_+[]{}|;:',.<>?/`~";


  constructor(private router: Router) {}

   verification() {   
  
  if (this.email === "amar@jant.tech" && this.password === "@mar2029UAHB") {
    this.router.navigate(['/home']);
   } else {
      this.message = "Email ou mot de passe incorrect";
    }
    
 } 
  
}

