import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { of, map, tap } from 'rxjs';
import { PaisesService } from '../../services/paises.service';
import { PaisesCacheService } from '../../services/paises-cache.service';
import { CountryDetail } from '../../models/paises.interface';

@Component({
    selector: 'app-paises-detail-page',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './paises-detail-page.html'
})
export class PaisesDetailPageComponent {
    private countriesService = inject(PaisesService);
    private cacheService = inject(PaisesCacheService);

    name = input.required<string>();


countryResource = rxResource({
  params: () => ({
    name: this.name()
  }),

  stream: ({ params }) => {

    const countryName = params.name;

    const cached = this.cacheService.getByName(countryName);

    if (cached) {
      console.log('Obtenido desde LocalStorage Cache');
      return of(cached);
    }

    console.log('Solicitando datos nuevos a la API');

    return this.countriesService.getCountryByName(countryName).pipe(

      map((arrayResponse: any) => {

        const data = Array.isArray(arrayResponse)
          ? arrayResponse[0]
          : arrayResponse;

        return data as CountryDetail;
      }),

      tap((countryObj: CountryDetail) =>
        this.cacheService.save(countryObj)
      )
    );
  }
});
  
}