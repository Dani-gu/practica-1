import { Component } from '@angular/core';
import { Pelicula } from '../../model/pelicula';
import { PeliculasService } from '../../servicios/peliculas';

@Component({
  selector: 'app-detalle-pelicula',
  standalone: true,
  imports: [],
  templateUrl: './detalle-pelicula.html',
  styleUrl: './detalle-pelicula.scss'
})
export class DetallePelicula {

  pelicula: Pelicula | undefined;

  constructor(private peliculasService: PeliculasService) {

    this.pelicula =
      this.peliculasService.obtenerPelicula('Interstellar');

  }

}