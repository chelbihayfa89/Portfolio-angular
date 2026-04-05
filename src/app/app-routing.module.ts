import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home/home.component';
import { ContactComponent } from './components/contact/contact/contact.component';
import { AboutComponent } from './components/about/about/about.component';
import { ProjectsComponent } from './components/projects/projects/projects.component';
import { ServicesComponent } from './components/services/services/services.component';
import { PortfolioComponent } from './components/portfolio/portfolio/portfolio.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  {
    path: 'projects',
    component: ProjectsComponent,
  },
  { path: 'service', component: ServicesComponent },
  { path: 'portfolio', component: PortfolioComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
