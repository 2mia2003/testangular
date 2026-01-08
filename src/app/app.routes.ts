import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
import { AddProduct } from './add-product/add-product';
import { ListeArticles } from './liste-articles/liste-articles';

export const routes: Routes = [
    {path:"" , component: Login },
    {path:"home" , component:Home  },
    {path:"product-list" , component:ProductList  },
    { path: 'products/:id', component: ProductDetails },
    {path:'add-product', component: AddProduct},
    {path:'liste-articles',component:ListeArticles}

];
