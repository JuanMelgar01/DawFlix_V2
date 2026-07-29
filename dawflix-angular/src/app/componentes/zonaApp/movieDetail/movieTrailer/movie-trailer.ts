import { Component, computed, inject, input } from '@angular/core';
import { Trailer } from '../../../../modelos/trailer';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-movie-trailer',
  imports: [],
  templateUrl: './movie-trailer.html',
  styleUrl: './movie-trailer.scss',
})
export class MovieTrailer {

  trailer = input.required<Trailer>();
  private sanitizer = inject(DomSanitizer);

  youtubeUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.trailer().key}`
    )
  );
}
