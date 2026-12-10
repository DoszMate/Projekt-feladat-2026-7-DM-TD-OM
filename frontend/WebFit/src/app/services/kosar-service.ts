import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class KosarService {

  private kosar = new BehaviorSubject<any[]>([]);

  kosar$ = this.kosar.asObservable();

  darab$ = this.kosar$.pipe(
    map(csomagok => csomagok.length)
  );

  hozzaad(csomag: any) {
    const jelenlegi = this.kosar.value;

    this.kosar.next([...jelenlegi, csomag]);
  }

  torol(index: number) {
    const jelenlegi = this.kosar.value;

    this.kosar.next(
      jelenlegi.filter((csomag, i) => i !== index)
    );
  }

  kosarTorles() {
    this.kosar.next([]);
  }
}