import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BejelentkezesService {

  private bejelentkezett = new BehaviorSubject<boolean>(false);

  beVanJelentkezve$ = this.bejelentkezett.asObservable();

  bejelentkezes() {
    this.bejelentkezett.next(true);
  }

  kijelentkezes() {
    this.bejelentkezett.next(false);
  }
}