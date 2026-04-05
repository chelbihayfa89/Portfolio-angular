import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home/home.component';
import { ContactComponent } from './components/contact/contact/contact.component';
import { AboutComponent } from './components/about/about/about.component';
import { ProjectsComponent } from './components/projects/projects/projects.component';
import { NavbarComponent } from './components/navbar/navbar/navbar.component';
import { ServicesComponent } from './components/services/services/services.component';
import { PortfolioComponent } from './components/portfolio/portfolio/portfolio.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ContactComponent,
    AboutComponent,
    ProjectsComponent,
    NavbarComponent,
    ServicesComponent,
    PortfolioComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
