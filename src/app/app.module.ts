import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './component/navbar/navbar.component';
import { BlogDashbordComponent } from './component/blog-dashbord/blog-dashbord.component';
import { BlogCardComponent } from './component/blog-card/blog-card.component';
import { BlogFormComponent } from './component/blog-form/blog-form.component';
import { BlogDetailsComponent } from './component/blog-details/blog-details.component';
import { HomeDashbordComponent } from './component/home-dashbord/home-dashbord.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { IntercepterService } from './service/intercepter.service';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    BlogDashbordComponent,
    BlogCardComponent,
    BlogFormComponent,
    BlogDetailsComponent,
    HomeDashbordComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  providers: [{
    provide:HTTP_INTERCEPTORS,
    useClass:IntercepterService,
    multi:true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
