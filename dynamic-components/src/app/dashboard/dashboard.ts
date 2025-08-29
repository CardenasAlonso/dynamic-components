import { Component } from '@angular/core';
import { Button } from '../button/button';
import { Card } from '../card/card';
import { Inpu } from '../input/input';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Button, Card, Inpu],
  template: `
    <h2>Dashboard</h2>

    <app-input 
      placeholder="Escribe tu nombre"
      [value]="username"
      (valueChange)="onUsernameChange($event)">
    </app-input>

    <app-card 
      [title]="cardData.title"
      [description]="cardData.description"
      [imageUrl]="cardData.imageUrl">
    </app-card>

    <app-button 
      label="Guardar"
      type="primary"
      (clicked)="onSave()">
    </app-button>
  `,
  styles:`
    .h2 {
      align-align: center;
    }
  `,
})
export class Dashboard {
  username: string = '';

  cardData = {
    title: 'Bienvenido',
    description: 'Aquí verás tus datos principales.',
    imageUrl: 'https://placehold.co/300x200'
  };

  onUsernameChange(newValue: string) {
    this.username = newValue;
    this.cardData.description = `Usuario: ${this.username}`;
  }

  onSave() {
    alert(`Datos guardados para: ${this.username}`);
  }
}
