import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesKontrakDeliveryNewApp } from './sales-kontrak-delivery-new-app';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../my-header';
import {DatePickerComponent, DateTimePickerComponent, TimePickerComponent} from '@progress/kendo-angular-dateinputs';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
    CellTemplateDirective,
    ColumnComponent, DataBindingDirective, FooterTemplateDirective,
    GridComponent, GroupFooterTemplateDirective,
    HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {DialogActionsComponent, DialogComponent, DialogTitleBarComponent} from '@progress/kendo-angular-dialog';
import {
  InputSeparatorComponent,
  NumericTextBoxComponent,
  SuffixTemplateDirective,
  TextBoxComponent
} from '@progress/kendo-angular-inputs';



@NgModule({
  declarations: [
    SalesKontrakDeliveryNewApp
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: SalesKontrakDeliveryNewApp}
        ]),
        CommonModule,
        MyHeader,
        DatePickerComponent,
        FormsModule,
        ReactiveFormsModule,
        GridComponent,
        ColumnComponent,
        HeaderTemplateDirective,
        CellTemplateDirective,
        FooterTemplateDirective,
        DataBindingDirective,
        SelectionDirective,
        ButtonComponent,
        DialogActionsComponent,
        DialogComponent,
        DialogTitleBarComponent,
        TextBoxComponent,
        InputSeparatorComponent,
        NumericTextBoxComponent,
        SuffixTemplateDirective,
        TimePickerComponent,
        DateTimePickerComponent,
        GroupFooterTemplateDirective
    ]
})
export class SalesKontrakDeliveryNewAppModule { }
