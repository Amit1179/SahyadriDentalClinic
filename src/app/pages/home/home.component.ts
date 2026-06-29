import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

declare const bootstrap: { Carousel: new (element: Element, options?: Record<string, unknown>) => unknown } | undefined;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    const carousel = document.getElementById('clinicCarousel');
    if (carousel && typeof bootstrap !== 'undefined') {
      new bootstrap.Carousel(carousel, { interval: 3500, ride: 'carousel' });
    }
  }
}
