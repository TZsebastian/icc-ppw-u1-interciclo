import { Injectable } from '@angular/core';
import { CountryDetail } from '../models/paises.interface';

@Injectable({ providedIn: 'root' })
export class PaisesCacheService {
  private readonly key = 'paises-cache-examen';

  getByName(name: string): CountryDetail | null {
    const map = this.readMap();
    return map[name.toLowerCase()] ?? null;
  }

  save(country: CountryDetail): void {
    const map = this.readMap();
    map[country.name.common.toLowerCase()] = country;
    localStorage.setItem(this.key, JSON.stringify(map));
  }

  private readMap(): Record<string, CountryDetail> {
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : {};
  }
}