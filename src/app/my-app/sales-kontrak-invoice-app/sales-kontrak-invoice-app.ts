import { Component } from '@angular/core';
import {MyAppService} from '../../my-app.service';

@Component({
  selector: 'app-sales-kontrak-invoice-app',
  standalone: false,
  templateUrl: './sales-kontrak-invoice-app.html',
  styleUrls: ['./sales-kontrak-invoice-app.css'],
})
export class SalesKontrakInvoiceApp {

  constructor(
    private myAppService: MyAppService
  ) {
    myAppService.isLoading = false;
  }

}
