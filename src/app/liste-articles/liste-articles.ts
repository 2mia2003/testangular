import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import e from 'express';

@Component({
  selector: 'app-liste-articles',
  imports: [],
  templateUrl: './liste-articles.html',
  styleUrl: './liste-articles.css',
})
export class ListeArticles {
  new_article ={
    titre: "from angular"
  }

  les_article : {created_at:"string",description:"string",
    id_article:number,id_categorie:number,titre:"string"}[] = [];
  

  constructor(public http: HttpClient) { 
   this.get_article(),
   this.add_article()
  }
  get_article(){
    this.http.get('http://localhost/backendAmar/article/get')
    .subscribe((reponse: any) => {

      // ici j ai la reponse de mon backend
      //console.log("REPONSE =",reponse);
      if(reponse.status){
        this.les_article = reponse.data;
      }else{
        console.log("Aucun article trouvé");
      }
       
    });
    
    }

    add_article(){
      this.http.post("http://localhost/backendAmar/article/add", this.new_article)
      .subscribe((reponse: any)=>{
        if(reponse.status){
          console.log("reponse de add = ",reponse);
        }
      })
    }



}
