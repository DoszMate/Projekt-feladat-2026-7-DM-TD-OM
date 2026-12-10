import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterOutlet, RouterLinkActive, RouterLink, Router } from '@angular/router';
import { BejelentkezesService } from './services/bejelentkezes-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatIconModule, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('WebFit');

  beVanJelentkezve: boolean = false;

  constructor(private bejelentkezesService: BejelentkezesService, private router: Router) {
    this.bejelentkezesService.beVanJelentkezve$.subscribe(
      allapot => {
        this.beVanJelentkezve = allapot;
      }
    );
  }

  kilepesMegerositese = false;

  kijelentkezes() {
    this.kilepesMegerositese = true;
  }

  kijelentkezesMegerositve() {
    this.bejelentkezesService.kijelentkezes();
    this.kilepesMegerositese = false;
    this.router.navigate(['/']);
  }

  megse() {
    this.kilepesMegerositese = false;
  }

}