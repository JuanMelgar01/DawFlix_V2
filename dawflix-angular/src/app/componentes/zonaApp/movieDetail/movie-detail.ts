import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../../servicios/movie';
import { Movie } from '../../../modelos/movie';
import { PuntuacionPipe } from '../../../pipes/puntuacion-pipe';
import { FavoriteButton } from '../../shared/favorite-button/favorite-button';
import { FavoriteService } from '../../../servicios/favorite-service';
import { Trailer } from '../../../modelos/trailer';
import { MovieTrailer } from './movieTrailer/movie-trailer';

@Component({
  selector: 'app-movie-detail',
  imports: [PuntuacionPipe, FavoriteButton, MovieTrailer],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss',
})
export class MovieDetail implements OnInit {

  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  private favoriteService = inject(FavoriteService);

  isFavorite = computed(() => {
    const movie = this.movie();
    return movie ? this.favoriteService.isFavorite(movie.id) : false;
  });

  toggleFavorite(): void {

    const movie = this.movie();
    if (!movie) {
        return;
    }
    this.favoriteService.toggleFavorite(movie.id);
  }
  

  movie = signal<Movie | null>(null);
  trailer = signal<Trailer | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movieService.getMovieById(id)
      .subscribe({
        next: (movie) => {
          this.movie.set(movie);
        }
      })
    
    this.movieService.getTrailerByMovieId(id)
      .subscribe({
        next: (trailer) => {
          console.log("trailer: ", trailer);
          this.trailer.set(trailer);
        }
      })
  }


}
