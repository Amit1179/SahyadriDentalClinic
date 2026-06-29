import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AppointmentComponent } from './pages/appointment/appointment.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home - SahadriDentalClinic' },
  { path: 'about', component: AboutComponent, title: 'About - SahadriDentalClinic' },
  { path: 'services', component: ServicesComponent, title: 'Services - SahadriDentalClinic' },
  { path: 'gallery', component: GalleryComponent, title: 'Gallery - SahadriDentalClinic' },
  { path: 'contact', component: ContactComponent, title: 'Contact - SahadriDentalClinic' },
  { path: 'appointment', component: AppointmentComponent, title: 'Book Appointment - SahadriDentalClinic' },
  { path: '**', redirectTo: '' }
];
