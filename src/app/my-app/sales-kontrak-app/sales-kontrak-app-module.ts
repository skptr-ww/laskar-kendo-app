import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesKontrakApp } from './sales-kontrak-app';
import {RouterModule} from '@angular/router';
import {DialogModalApp} from "../dialog-modal-app";
import {MyHeader} from "../my-header";
import {PopupmsgApp} from "../popupmsg-app";
import {ReactiveFormsModule} from '@angular/forms';
import {
    InputSeparatorComponent,
    NumericTextBoxComponent,
    SuffixTemplateDirective, TextAreaComponent,
    TextBoxComponent
} from '@progress/kendo-angular-inputs';
import {DatePickerComponent} from '@progress/kendo-angular-dateinputs';
import {AutoCompleteComponent, DropDownListComponent} from '@progress/kendo-angular-dropdowns';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {UppercaseDirective} from '../uppercase.directive';
import {CardBodyComponent, CardComponent, CardHeaderComponent} from "@progress/kendo-angular-layout";
import {
  CellTemplateDirective,
  ColumnComponent,
  FooterTemplateDirective,
  GridComponent, HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';



@NgModule({
  declarations: [
    SalesKontrakApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: SalesKontrakApp}
    ]),
    CommonModule,
    DialogModalApp,
    MyHeader,
    PopupmsgApp,
    ReactiveFormsModule,
    TextBoxComponent,
    DatePickerComponent,
    DropDownListComponent,
    NumericTextBoxComponent,
    InputSeparatorComponent,
    SuffixTemplateDirective,
    ButtonComponent,
    AutoCompleteComponent,
    TextAreaComponent,
    UppercaseDirective,
    CardComponent,
    CardHeaderComponent,
    CardBodyComponent,
    GridComponent,
    CellTemplateDirective,
    ColumnComponent,
    FooterTemplateDirective,
    HeaderTemplateDirective,
    SelectionDirective
  ]
})
export class SalesKontrakAppModule { }
