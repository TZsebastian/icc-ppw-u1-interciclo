import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaisesService } from '../../services/paises.service';
import { HeroComponent } from '../../../../components/hero/hero';
import { PaisCardComponent } from '../../../../components/paises-card/paises-card';

@Component({
  selector: 'app-paises-page',
  standalone: true,
  imports: [HeroComponent, PaisCardComponent],
  templateUrl: './paises-page.html'
})
export class PaisesPageComponent {
  private countriesService = inject(PaisesService);

  countriesResource = rxResource({
    stream: () => this.countriesService.getCountries()
  });
}