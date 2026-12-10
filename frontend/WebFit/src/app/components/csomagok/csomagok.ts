
import { Component } from '@angular/core';
import { KosarService } from '../../services/kosar-service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-csomagok',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './csomagok.html',
  styleUrl: './csomagok.css'
})

export class Csomagok {

  kivalasztottKategoria = 'osszes';
  kivalasztottNem = 'osszes';

  csomagok = [
    {
      cim: 'Fogyás nőknek heti 2 nap',
      ar: 6990,
      kategoria: 'kezdo',
      nem: 'no',
      kep: '2nf.jpg'
    },
    {
      cim: 'Fogyás nőknek heti 3 nap',
      ar: 7990,
      kategoria: 'kezdo',
      nem: 'no',
      kep: '3nf.jpg'
    },
    {
      cim: 'Fogyás nőknek heti 4 nap',
      ar: 10990,
      kategoria: 'halado',
      nem: 'no',
      kep: '4nf.jpg'
    },
    {
      cim: 'Fogyás nőknek heti 5 nap',
      ar: 11990,
      kategoria: 'halado',
      nem: 'no',
      kep: '5nf.jpg'
    },
    {
      cim: 'Fogyás nőknek heti 6 nap',
      ar: 13990,
      kategoria: 'profi',
      nem: 'no',
      kep: '6nf.jpg'
    },
    {
      cim: 'Fogyás férfiaknak heti 2 nap',
      ar: 6990,
      kategoria: 'kezdo',
      nem: 'ferfi',
      kep: '2ff.jpg'
    },
    {
      cim: 'Fogyás férfiaknak heti 3 nap',
      ar: 7990,
      kategoria: 'kezdo',
      nem: 'ferfi',
      kep: '3ff.jpg'
    },
    {
      cim: 'Fogyás férfiaknak heti 4 nap',
      ar: 10990,
      kategoria: 'halado',
      nem: 'ferfi',
      kep: '4ff.jpg'
    },
    {
      cim: 'Fogyás férfiaknak heti 5 nap',
      ar: 11990,
      kategoria: 'halado',
      nem: 'ferfi',
      kep: '5ff.jpg'
    },
    {
      cim: 'Fogyás férfiaknak heti 6 nap',
      ar: 13990,
      kategoria: 'profi',
      nem: 'ferfi',
      kep: '6ff.jpg'
    },
    {
      cim: 'Tömegnövelés nőknek heti 2 nap',
      ar: 6990,
      kategoria: 'kezdo',
      nem: 'no',
      kep: '2nt.jpg'
    },
    {
      cim: 'Tömegnövelés nőknek heti 3 nap',
      ar: 7990,
      kategoria: 'kezdo',
      nem: 'no',
      kep: '3nt.jpg'
    },
    {
      cim: 'Tömegnövelés nőknek heti 4 nap',
      ar: 10990,
      kategoria: 'halado',
      nem: 'no',
      kep: '4nt.jpg'
    },
    {
      cim: 'Tömegnövelés nőknek heti 5 nap',
      ar: 11990,
      kategoria: 'halado',
      nem: 'no',
      kep: '5nt.jpg'
    },
    {
      cim: 'Tömegnövelés nőknek heti 6 nap',
      ar: 13990,
      kategoria: 'profi',
      nem: 'no',
      kep: '6nt.jpg'
    },
    {
      cim: 'Tömegnövelés férfiaknak heti 2 nap',
      ar: 6990,
      kategoria: 'kezdo',
      nem: 'ferfi',
      kep: '2ft.jpg'
    },
    {
      cim: 'Tömegnövelés férfiaknak heti 3 nap',
      ar: 7990,
      kategoria: 'kezdo',
      nem: 'ferfi',
      kep: '3ft.jpg'
    },
    {
      cim: 'Tömegnövelés férfiaknak heti 4 nap',
      ar: 10990,
      kategoria: 'halado',
      nem: 'ferfi',
      kep: '4ft.jpg'
    },
    {
      cim: 'Tömegnövelés férfiaknak heti 5 nap',
      ar: 11990,
      kategoria: 'halado',
      nem: 'ferfi',
      kep: '5ft.jpg'
    },
    {
      cim: 'Tömegnövelés férfiaknak heti 6 nap',
      ar: 13990,
      kategoria: 'profi',
      nem: 'ferfi',
      kep: '6ft.jpg'
    }
  ];

  szurtCsomagok = this.csomagok;

  constructor(private kosarService: KosarService) { }

  // Csomag hozzáadása a kosárhoz
  uzenetLatszik = false;

  kosarba(csomag: any) {
    this.kosarService.hozzaad(csomag);

    this.uzenetLatszik = true;

    setTimeout(() => {
      this.uzenetLatszik = false;
    }, 2000);
  }

  // Kategória szerinti szűrés
  szureskategoria(kategoria: string) {
    this.kivalasztottKategoria = kategoria;
    this.szures();
  }

  // Nem szerinti szűrés
  szuresnem(nem: string) {
    this.kivalasztottNem = nem;
    this.szures();
  }

  // Szűrés
  szures() {
    this.szurtCsomagok = this.csomagok.filter(csomag => {

      const kategoriaEgyezik =
        this.kivalasztottKategoria === 'osszes' ||
        csomag.kategoria === this.kivalasztottKategoria;

      const nemEgyezik =
        this.kivalasztottNem === 'osszes' ||
        csomag.nem === this.kivalasztottNem;

      return kategoriaEgyezik && nemEgyezik;

    });
  }

}
