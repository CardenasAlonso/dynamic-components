import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="card">
      <img [src]="imageUrl" alt="{{ title }}" />
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 15px;
      max-width: 300px;
      text-align: center;
    }
    img {
      width: 100%;
      border-radius: 6px;
    }
  `]
})
export class Card {
  @Input() title!: string;
  @Input() description!: string;
  @Input() imageUrl!: string;
}
