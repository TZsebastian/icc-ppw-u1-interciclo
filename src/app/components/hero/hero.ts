import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html'
})
export class HeroComponent {

    totalElementos = input<number>(0);
  estaCargando = input<boolean>(false);
  tieneError = input<boolean>(false);
}