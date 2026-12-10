import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './fooldal.html',
  styleUrl: './fooldal.css'
})
export class Fooldal {

currentStory = 0;

stories = [
  {
    name: 'Kovács Péter',
    result: '12 kg fogyás',
    description: 'Sikerült elérnem a kitűzött célomat!',
    image: '/carousel kep1.jpg'
  },
  {
    name: 'Nagy Anna',
    result: 'Izomépítés',
    description: 'Sokat fejlődtem a közös edzések során!',
    image: '/carousel kep2.jpg'
  },
  {
    name: 'Szabó Márk',
    result: '18 kg fogyás',
    description: 'Megváltozott az életmódom!',
    image: '/carousel kep3.jpeg'
  }
];

nextStory() {
  this.currentStory =
    (this.currentStory + 1) % this.stories.length;
}

previousStory() {
  this.currentStory =
    (this.currentStory - 1 + this.stories.length)
    % this.stories.length;
}

}
