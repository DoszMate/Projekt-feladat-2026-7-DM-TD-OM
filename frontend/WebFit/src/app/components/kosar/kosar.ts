import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { KosarService } from '../../services/kosar-service';
import { BejelentkezesService } from '../../services/bejelentkezes-service';

@Component({
  selector: 'app-kosar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './kosar.html',
  styleUrl: './kosar.css'
})
export class Kosar {
  csomagok: any[] = [];
  vegosszeg = 0;
  beVanJelentkezve = false;

  constructor(
    private kosarService: KosarService,
    private bejelentkezesService: BejelentkezesService,
    private router: Router
  ) {
    this.kosarService.kosar$.subscribe(csomagok => {
      this.csomagok = csomagok;

      this.vegosszeg = csomagok.reduce(
        (osszeg, csomag) => osszeg + csomag.ar,
        0
      );
    });

    this.bejelentkezesService.beVanJelentkezve$.subscribe(
      allapot => {
        this.beVanJelentkezve = allapot;
      }
    );
  }

  torles(index: number) {
    this.kosarService.torol(index);
  }

  tovabbAFizeteshez() {
    if (this.beVanJelentkezve) {
      this.router.navigate(['/fizetes']);
    } else {
      this.router.navigate(['/bejelentkezes']);
    }
  }
}