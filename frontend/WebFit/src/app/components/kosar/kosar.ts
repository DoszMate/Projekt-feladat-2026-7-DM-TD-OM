import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KosarService } from '../../services/kosar-service';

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

  constructor(private kosarService: KosarService) {
    this.kosarService.kosar$.subscribe(
      csomagok => {
        this.csomagok = csomagok;

        this.vegosszeg = csomagok.reduce(
          (osszeg, csomag) => osszeg + csomag.ar,
          0
        );
      }
    );
  }

  torles(index: number) {
    this.kosarService.torol(index);
  }
}