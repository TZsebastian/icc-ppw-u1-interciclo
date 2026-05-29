import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-header.html'
})
export class AppHeaderComponent {


  asignatura = 'Programación y Plataformas Web';
  evaluacion = 'Examen Práctico Angular';
  nombreCompleto = 'Tu Nombre Completo Aquí'; 
  carrera = 'Ingeniería en Sistemas'
  repoGithub = 'hhttps://github.com/TZsebastian/icc-ppw-u1-interciclo'; 
}