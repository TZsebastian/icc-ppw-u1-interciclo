export interface CountryList {
  name: {
    common: string;
    official: string;
  };
  capital: string[];
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
}

export interface CountryDetail extends CountryList {
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  population: number;
}