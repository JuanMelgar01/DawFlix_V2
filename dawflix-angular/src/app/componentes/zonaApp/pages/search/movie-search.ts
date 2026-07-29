import { Component, inject, OnInit, signal } from '@angular/core';
import { Movie } from '../../../../modelos/movie';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { distinctUntilChanged } from 'rxjs/internal/operators/distinctUntilChanged';
import { debounceTime } from 'rxjs/internal/operators/debounceTime';
import { filter, switchMap } from 'rxjs';
import { MovieService } from '../../../../servicios/movie';
import { MovieCard } from '../../movieCard/movie-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-search',
  imports: [MovieCard, CommonModule, ReactiveFormsModule],
  templateUrl: './movie-search.html',
  styleUrl: './movie-search.scss',
})
export class MovieSearch implements OnInit {

  results = signal<Movie[]>([]);
  loading = signal<boolean>(false);
  movieService = inject(MovieService);

  searchControl = new FormControl('', { nonNullable: true });

  ngOnInit() {
    this.searchControl.valueChanges.pipe(
      filter(query => query.length > 3),
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query => {
        this.loading.set(true);
        return this.movieService.searchMovies(query);
      })
    ).subscribe(movies => {
      this.results.set(movies);
      this.loading.set(false);
    });
  }

}
