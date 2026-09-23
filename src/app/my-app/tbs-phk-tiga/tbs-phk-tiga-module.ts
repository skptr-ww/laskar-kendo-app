import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TbsPhkTiga } from './tbs-phk-tiga';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../my-header';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {
  InputSeparatorComponent,
  NumericTextBoxComponent,
  SuffixTemplateDirective, TextAreaComponent,
  TextBoxDirective
} from '@progress/kendo-angular-inputs';
import {DatePickerComponent, DateTimePickerComponent, TimePickerComponent} from '@progress/kendo-angular-dateinputs';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {AutoCompleteComponent, FilterDirective} from '@progress/kendo-angular-dropdowns';
import {UppercaseDirective} from "../uppercase.directive";
import {SVGIconComponent} from "@progress/kendo-angular-icons";
import {TooltipDirective} from '@progress/kendo-angular-tooltip';
import {WindowComponent} from '@progress/kendo-angular-dialog';
import {
    CellTemplateDirective,
    ColumnComponent, DataBindingDirective,
    FooterTemplateDirective, SelectionDirective,
    GridComponent, HeaderTemplateDirective
} from '@progress/kendo-angular-grid';



@NgModule({
  declarations: [
    TbsPhkTiga
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: TbsPhkTiga}
        ]),
        CommonModule,
        MyHeader,
        ReactiveFormsModule,
        NumericTextBoxComponent,
        TextBoxDirective,
        DatePickerComponent,
        TimePickerComponent,
        ButtonComponent,
        DateTimePickerComponent,
        AutoCompleteComponent,
        FilterDirective,
        UppercaseDirective,
        InputSeparatorComponent,
        SuffixTemplateDirective,
        TextAreaComponent,
        SVGIconComponent,
        FormsModule,
        TooltipDirective,
        WindowComponent,
        GridComponent,
        SelectionDirective,
        CellTemplateDirective,
        ColumnComponent,
        FooterTemplateDirective,
        HeaderTemplateDirective,
        DataBindingDirective
    ]
})
export class TbsPhkTigaModule { }
