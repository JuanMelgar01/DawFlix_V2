import { Component, computed, inject, input } from '@angular/core';
import { Movie } from '../../../modelos/movie';
import { FavoriteService } from '../../../servicios/favorite-service';
import { Router } from '@angular/router';
import { PuntuacionPipe } from '../../../pipes/puntuacion-pipe';
import { FavoriteButton } from '../../shared/favorite-button/favorite-button';

@Component({
  selector: 'app-movie-card',
  imports: [PuntuacionPipe, FavoriteButton],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.scss',
})
export class MovieCard {

  private favoriteService = inject(FavoriteService);
  private router = inject(Router);

  movie = input.required<Movie>();

  isFavorite = computed(() => this.favoriteService.isFavorite(this.movie().id));

toggleFavorite(): void {

    this.favoriteService.toggleFavorite(
        this.movie().id
    );

}

  goToMovie(): void {
    this.router.navigate(['/movie', this.movie().id]);
  }

}
