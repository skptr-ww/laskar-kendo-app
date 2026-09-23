import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyDataPemanenApp } from './my-data-pemanen-app';
import {RouterModule} from '@angular/router';
import {PopupmsgApp} from '../popupmsg-app';
import {MyHeader} from '../my-header';
import {ComboBoxComponent} from '@progress/kendo-angular-dropdowns';
import {ReactiveFormsModule} from '@angular/forms';
import {
  FormFieldComponent,
  NumericTextBoxComponent,
  SwitchComponent, TextAreaDirective,
  TextBoxDirective
} from '@progress/kendo-angular-inputs';
import {LabelComponent} from '@progress/kendo-angular-label';
import {DatePickerComponent} from '@progress/kendo-angular-dateinputs';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {
  CellTemplateDirective,
  ColumnComponent,
  GridComponent,
  HeaderTemplateDirective,
  SelectionDirective
} from '@progress/kendo-angular-grid';
import {DialogModalApp} from '../dialog-modal-app';



@NgModule({
  declarations: [
    MyDataPemanenApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: MyDataPemanenApp}
    ]),
    CommonModule,
    PopupmsgApp,
    MyHeader,
    ComboBoxComponent,
    ReactiveFormsModule,
    FormFieldComponent,
    LabelComponent,
    DatePickerComponent,
    TextBoxDirective,
    NumericTextBoxComponent,
    SwitchComponent,
    TextAreaDirective,
    ButtonComponent,
    GridComponent,
    ColumnComponent,
    SelectionDirective,
    HeaderTemplateDirective,
    CellTemplateDirective,
    DialogModalApp
  ]
})
export class DataPemanenAppModule { }
