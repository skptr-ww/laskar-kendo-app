import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { DatasupplierTbsApp } from './datasupplier-tbs-app';
import { MyHeader } from '../my-header';
import { RouterModule } from '@angular/router';
import {
    TextBoxDirective,
    NumericTextBoxComponent,
    TextAreaComponent,
    RadioButtonComponent
} from '@progress/kendo-angular-inputs';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {UppercaseDirective} from '../uppercase.directive';
import {DialogModalApp} from '../dialog-modal-app';
import {PopupmsgApp} from '../popupmsg-app';
import { GridModule } from '@progress/kendo-angular-grid';
import {LabelComponent} from '@progress/kendo-angular-label';


@NgModule({
  declarations: [
    DatasupplierTbsApp
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: DatasupplierTbsApp}
    ]),
    CommonModule,
    ReactiveFormsModule,
    MyHeader,
    TextBoxDirective,
    TextAreaComponent,
    NumericTextBoxComponent,
    ButtonComponent,
    UppercaseDirective,
    DialogModalApp,
    PopupmsgApp,
    GridModule,
    RadioButtonComponent,
    LabelComponent
  ]
})
export class DatasupplierTbsAppModule { }
