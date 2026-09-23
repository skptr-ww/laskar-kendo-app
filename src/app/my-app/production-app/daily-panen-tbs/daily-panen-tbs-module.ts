import {CUSTOM_ELEMENTS_SCHEMA, NgModule} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DailyPanenTbs } from './daily-panen-tbs';
import {DialogModalApp} from '../../dialog-modal-app';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AutoCompleteComponent, ComboBoxComponent, FilterDirective} from '@progress/kendo-angular-dropdowns';
import {DatePickerComponent} from '@progress/kendo-angular-dateinputs';
import {NumericTextBoxComponent, TextBoxDirective} from '@progress/kendo-angular-inputs';
import {FloatingLabelComponent} from '@progress/kendo-angular-label';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import { DailyPanenTbsForm } from './daily-panen-tbs-form';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../../my-header';
import {SVGIconComponent} from '@progress/kendo-angular-icons';
import {GridListDailyPanenComponent} from '../component-app/grid-list-daily-panen.component';
import {
  CellTemplateDirective,
  ColumnComponent, FooterTemplateDirective,
  GridComponent,
  HeaderTemplateDirective,
  SelectionDirective
} from '@progress/kendo-angular-grid';
import { GridDailyPanenComponent } from './grid-daily-panen.component';
import { GridSummaryDailyPanenComponent } from './grid-summary-daily-panen.component';
import {TooltipDirective} from "@progress/kendo-angular-tooltip";



@NgModule({
  declarations: [
    DailyPanenTbs,
    DailyPanenTbsForm,
    GridListDailyPanenComponent,
    GridDailyPanenComponent,
    GridSummaryDailyPanenComponent
  ],
  exports: [
    GridListDailyPanenComponent, DailyPanenTbsForm,
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: DailyPanenTbs}
        ]),
        CommonModule,
        DialogModalApp,
        ReactiveFormsModule,
        ComboBoxComponent,
        AutoCompleteComponent,
        DatePickerComponent,
        FilterDirective,
        TextBoxDirective,
        FloatingLabelComponent,
        NumericTextBoxComponent,
        ButtonComponent,
        MyHeader,
        SVGIconComponent,
        FormsModule,
        GridComponent,
        ColumnComponent,
        SelectionDirective,
        HeaderTemplateDirective,
        CellTemplateDirective,
        FooterTemplateDirective,
        TooltipDirective,
    ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class DailyPanenTbsModule { }
