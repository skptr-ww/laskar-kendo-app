import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeliveryTbs } from './delivery-tbs';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../../my-header';
import {
  TabContentDirective,
  TabStripComponent,
  TabStripTabComponent,
  TabTitleDirective
} from '@progress/kendo-angular-layout';
import { UpdateDeliveryTbs } from './update-delivery-tbs/update-delivery-tbs';
import {DialogModalApp} from '../../dialog-modal-app';
import {ReactiveFormsModule} from "@angular/forms";
import {
  AutoCompleteComponent,
  ComboBoxComponent,
  FilterDirective,
  SuffixTemplateDirective
} from '@progress/kendo-angular-dropdowns';
import {
    InputSeparatorComponent,
    NumericTextBoxComponent, TextAreaComponent,
    TextBoxComponent,
    TextBoxSuffixTemplateDirective
} from '@progress/kendo-angular-inputs';
import {DatePickerComponent, DateTimePickerComponent} from '@progress/kendo-angular-dateinputs';
import {SVGIconComponent} from '@progress/kendo-angular-icons';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {
  CellTemplateDirective,
  ColumnComponent,
  FooterTemplateDirective, GridComponent,
  HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';
import {PopupmsgApp} from '../../popupmsg-app';



@NgModule({
  declarations: [
    DeliveryTbs,
    UpdateDeliveryTbs,
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: DeliveryTbs}
        ]),
        CommonModule,
        MyHeader,
        TabStripComponent,
        TabTitleDirective,
        TabStripTabComponent,
        TabContentDirective,
        DialogModalApp,
        ReactiveFormsModule,
        ComboBoxComponent,
        TextBoxComponent,
        DateTimePickerComponent,
        SVGIconComponent,
        DatePickerComponent,
        InputSeparatorComponent,
        ButtonComponent,
        NumericTextBoxComponent,
        AutoCompleteComponent,
        ColumnComponent,
        FooterTemplateDirective,
        SuffixTemplateDirective,
        HeaderTemplateDirective,
        CellTemplateDirective,
        FilterDirective,
        TextBoxSuffixTemplateDirective,
        PopupmsgApp,
        GridComponent,
        SelectionDirective,
        TextAreaComponent
    ]
})
export class DeliveryTbsModule { }
