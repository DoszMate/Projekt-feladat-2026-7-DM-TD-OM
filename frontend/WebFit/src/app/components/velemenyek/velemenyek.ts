
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-velemenyek',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule],
  templateUrl: './velemenyek.html',
  styleUrl: './velemenyek.css'
})
export class Velemenyek {

  felhasznalonev = '';
  velemenySzoveg = '';

  velemenyek = [
    {
      nev: 'Kovács Anna',
      csillag: 5,
      szoveg: 'Nagyon elégedett vagyok a csomaggal! Az edzésterv könnyen követhető, és már rövid idő után éreztem a fejlődést.'
    },
    {
      nev: 'Nagy Péter',
      csillag: 5,
      szoveg: 'Szuper edzésterv és nagyon jó receptek! Segített abban, hogy rendszeresebben és tudatosabban eddzek.'
    },
    {
      nev: 'Szabó Réka',
      csillag: 4,
      szoveg: 'Nagyon tetszik, hogy minden egy helyen megtalálható. A receptek változatosak, az edzések pedig jól felépítettek.'
    },
    {
      nev: 'Tóth Márk',
      csillag: 5,
      szoveg: 'Kezdőként vágtam bele, és nagyon örülök, hogy ezt a csomagot választottam. Könnyen követhető és motiváló!'
    },
    {
      nev: 'Varga Eszter',
      csillag: 5,
      szoveg: 'Végre találtam egy olyan edzéstervet, amit hosszú távon is szívesen követek. Csak ajánlani tudom!'
    },
    {
      nev: 'Kiss Bence',
      csillag: 4,
      szoveg: 'Átlátható, jól összeállított csomagok és hasznos receptek. Nagyon jó választás volt!'
    }
  ];

  velemenyKuldes() {

    if (
      !this.felhasznalonev.trim() ||
      !this.velemenySzoveg.trim()
    ) {
      return;
    }

    this.velemenyek.unshift({
      nev: this.felhasznalonev.trim(),
      csillag: 5,
      szoveg: this.velemenySzoveg.trim()
    });

    this.felhasznalonev = '';
    this.velemenySzoveg = '';

  }

}
