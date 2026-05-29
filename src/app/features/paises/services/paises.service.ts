import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { CountryList, CountryDetail } from '../models/paises.interface';

@Injectable({ providedIn: 'root' })
export class PaisesService {
  private http = inject(HttpClient);

  getCountries(): Observable<CountryList[]> {
    return this.http.get<CountryList[]>('https://restcountries.com/v3.1/all?fields=name,capital,flags').pipe(
      catchError(() => throwError(() => new Error('Error al obtener el listado de países')))
    );
  }

  getCountryByName(name: string): Observable<CountryDetail[]> {
    return this.http.get<CountryDetail[]>(`https://restcountries.com/v3.1/name/${name}?fields=name,flags,capital,maps,population`).pipe(
      catchError(() => throwError(() => new Error(`Error al obtener detalle de ${name}`)))
    );
  }
}

