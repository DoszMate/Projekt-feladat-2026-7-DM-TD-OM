import { Component } from '@angular/core';
import { BejelentkezesService } from '../../services/bejelentkezes-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bejelentkezes',
  imports: [],
  templateUrl: './bejelentkezes.html',
  styleUrl: './bejelentkezes.css',
})
export class Bejelentkezes {

  showRegistration = false;
  selectedRole = '';

  constructor(
    private bejelentkezesService: BejelentkezesService,
    private router: Router
  ) {}

  onRoleChange(event: Event) {
    this.selectedRole =
      (event.target as HTMLSelectElement).value;
  }

  bejelentkezesSikeres() {
    this.bejelentkezesService.bejelentkezes();
    this.router.navigate(['/']);
  }
}