import { Component, input, output } from '@angular/core';
import { LucideAngularModule, Heart } from 'lucide-angular';

@Component({
  selector: 'app-favorite-button',
  imports: [LucideAngularModule],
  templateUrl: './favorite-button.html',
  styleUrl: './favorite-button.scss',
})
export class FavoriteButton {

  readonly Heart = Heart;
  
  isFavorite = input.required<boolean>();

  favoriteClick = output<void>();

  onClick(event: MouseEvent): void {

    event.stopPropagation();

    this.favoriteClick.emit();

  }
}
