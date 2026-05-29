import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CountryList } from '../../features/paises/models/paises.interface';

@Component({
  selector: 'app-pais-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './paises-card.html'
})
export class PaisCardComponent {

  paisInfo = input.required<CountryList>();
}