import { Component } from '@angular/core';
import { PeliculasService } from '../../servicios/peliculas';
import { Pelicula } from '../../model/pelicula';

@Component({
  selector: 'app-lista-peliculas',
  standalone: true,
  imports: [],
  templateUrl: './lista-peliculas.html',
  styleUrl: './lista-peliculas.scss'
})
export class ListaPeliculas {

  peliculas: Pelicula[] = [];

  constructor(private peliculasService: PeliculasService) {
    this.peliculas = this.peliculasService.obtenerPeliculas();
  }

}