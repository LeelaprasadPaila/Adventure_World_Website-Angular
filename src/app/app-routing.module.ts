import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ServicesComponent } from './services/services.component';
import { BlogComponent } from './blog/blog.component';
import { ContactusComponent } from './contactus/contactus.component';

const routes: Routes = [
  { path: '', component: HomeComponent, title: 'A-World | Adventure World Expeditions' },
  { path: 'about', component: AboutComponent, title: 'About Us | A-World' },
  { path: 'services', component: ServicesComponent, title: 'Expeditions & Services | A-World' },
  { path: 'blog', component: BlogComponent, title: 'Journal & Video | A-World' },
  { path: 'contactus', component: ContactusComponent, title: 'Contact Us | A-World' },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
