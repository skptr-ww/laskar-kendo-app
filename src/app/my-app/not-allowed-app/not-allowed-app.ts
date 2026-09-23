import { Component } from '@angular/core';
import { Location } from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-not-allowed-app',
  standalone: false,
  templateUrl: './not-allowed-app.html',
  styleUrls: ['./not-allowed-app.css'],
})
export class NotAllowedApp {
  constructor(
    private location: Location,
    private router: Router,
  ) {}

  onClickKembali() {
    this.router.navigate(['/home']);
  }

  goBack(): void {
    this.location.back();
  }
}
