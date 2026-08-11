import { Injectable } from '@angular/core';
import { Pelicula } from '../model/pelicula';

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {

  private peliculas: Pelicula[] = [

    {
      id: 1,
      titulo: 'Avengers: Endgame',
      descripcion: 'Los Vengadores se enfrentan a Thanos para intentar restaurar el universo.',
      genero: 'Acción',
      anio: 2019,
      calificacion: 8.4
    },

    {
      id: 2,
      titulo: 'Spider-Man: No Way Home',
      descripcion: 'Peter Parker enfrenta las consecuencias de revelar su identidad.',
      genero: 'Acción',
      anio: 2021,
      calificacion: 8.2
    },

    {
      id: 3,
      titulo: 'Interstellar',
      descripcion: 'Un grupo de astronautas viaja por el espacio buscando un nuevo hogar.',
      genero: 'Ciencia ficción',
      anio: 2014,
      calificacion: 8.7
    },

    {
      id: 4,
      titulo: 'The Batman',
      descripcion: 'Batman investiga una serie de crímenes que afectan a Gotham.',
      genero: 'Crimen',
      anio: 2022,
      calificacion: 7.8
    },

    {
      id: 5,
      titulo: 'Jurassic World',
      descripcion: 'Un parque de dinosaurios se convierte nuevamente en una amenaza.',
      genero: 'Aventura',
      anio: 2015,
      calificacion: 7.0
    }

  ];

  constructor() {}

  obtenerPeliculas(): Pelicula[] {
    return this.peliculas;
  }

  obtenerPelicula(titulo: string): Pelicula | undefined {

    return this.peliculas.find(
      pelicula => pelicula.titulo.toLowerCase() === titulo.toLowerCase()
    );

  }

}