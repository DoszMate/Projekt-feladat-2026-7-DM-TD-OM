import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KosarService } from '../../services/kosar-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fizetes',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './fizetes.html',
  styleUrl: './fizetes.css'
})
export class Fizetes {

  csomagok: any[] = [];
  vegosszeg = 0;
  rendelesSikeres = false;

  nev = '';
  email = '';
  telefonszam = '';
  iranyitoszam = '';
  varos = '';
  cim = '';

  constructor(private kosarService: KosarService) {
    this.kosarService.kosar$.subscribe(csomagok => {
      this.csomagok = csomagok;

      this.vegosszeg = csomagok.reduce(
        (osszeg, csomag) => osszeg + csomag.ar,
        0
      );
    });
  }

  rendelesLeadasa() {

    if (
      !this.nev.trim() ||
      !this.email.trim() ||
      !this.telefonszam.trim() ||
      !this.iranyitoszam.trim() ||
      !this.varos.trim() ||
      !this.cim.trim()
    ) {
      return;
    }

    this.rendelesSikeres = true;
    this.kosarService.kosarTorles();
  }

}