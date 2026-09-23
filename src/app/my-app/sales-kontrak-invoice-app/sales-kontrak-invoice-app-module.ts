import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesKontrakInvoiceApp } from './sales-kontrak-invoice-app';
import {RouterModule} from '@angular/router';



@NgModule({
  declarations: [
    SalesKontrakInvoiceApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: SalesKontrakInvoiceApp, pathMatch: 'full'}
    ]),
    CommonModule
  ]
})
export class SalesKontrakInvoiceAppModule { }
