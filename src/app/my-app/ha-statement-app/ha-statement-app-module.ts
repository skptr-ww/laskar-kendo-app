import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyHaStatementApp } from './my-ha-statement-app';
import {PopupmsgApp} from '../popupmsg-app';
import {DialogModalApp, DialogTypeClass} from '../dialog-modal-app';
import {MyAppService} from '../../my-app.service';
import {MyHeader} from '../my-header';
import {RouterModule} from '@angular/router';
import {ReactiveFormsModule} from '@angular/forms';
import {ComboBoxComponent} from '@progress/kendo-angular-dropdowns';
import {
  FormFieldComponent,
  NumericTextBoxComponent,
  TextAreaComponent,
  TextBoxComponent, TextBoxDirective
} from '@progress/kendo-angular-inputs';
import {LabelComponent} from '@progress/kendo-angular-label';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {
  CellTemplateDirective,
  ColumnComponent,
  GridComponent,
  HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';



@NgModule({
  declarations: [
    MyHaStatementApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: MyHaStatementApp}
    ]),
    CommonModule,
    MyHeader,
    PopupmsgApp,
    DialogModalApp,
    ReactiveFormsModule,
    ComboBoxComponent,
    FormFieldComponent,
    LabelComponent,
    NumericTextBoxComponent,
    TextBoxComponent,
    TextAreaComponent,
    ButtonComponent,
    TextBoxDirective,
    GridComponent,
    ColumnComponent,
    HeaderTemplateDirective,
    CellTemplateDirective,
    SelectionDirective
  ]
})
export class HaStatementAppModule {



}
