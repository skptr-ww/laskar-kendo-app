import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { MainUpdateProduksiPks } from './main-update-produksi-pks/main-update-produksi-pks';
import {MyProdPksService} from './my-prod-pks.service';
import {MyHeader} from '../my-header';
import {PopupmsgApp} from '../popupmsg-app';
import {RouterModule} from '@angular/router';
import {DatePickerComponent, DateTimePickerComponent, TimePickerComponent} from '@progress/kendo-angular-dateinputs';
import {
  CardBodyComponent,
  CardComponent,
  CardHeaderComponent,
  ExpansionPanelComponent, ExpansionPanelTitleDirective
} from '@progress/kendo-angular-layout';
import {
  InputSeparatorComponent,
  NumericTextBoxComponent,
  SuffixTemplateDirective, TextAreaComponent, TextBoxComponent
} from '@progress/kendo-angular-inputs';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import { PksOlahComponent } from './update-component/pks-olah-component';
import { CpoOlahComponent } from './update-component/cpo-olah-component';
import { PkOlahComponent } from './update-component/pk-olah-component';
import {TooltipDirective} from "@progress/kendo-angular-tooltip";
import {DropDownListComponent} from "@progress/kendo-angular-dropdowns";
import { ListProsesOlahComopnent } from './update-component/list-proses-olah-comopnent';
import {
  CellTemplateDirective,
  ColumnComponent,
  FooterTemplateDirective,
  GridComponent, HeaderTemplateDirective,
  SelectionDirective
} from "@progress/kendo-angular-grid";
import {DialogModalApp} from "../dialog-modal-app";
import {SkipTabOnReadonlyDirective} from "../skip-tab-on-read-only.directive";



@NgModule({
  declarations: [
    MainUpdateProduksiPks,
    PksOlahComponent,
    CpoOlahComponent,
    PkOlahComponent,
    ListProsesOlahComopnent
  ],
    imports: [
        RouterModule.forChild([
            {path: '', component: MainUpdateProduksiPks}
        ]),
        CommonModule,
        ReactiveFormsModule,
        MyHeader,
        PopupmsgApp,
        DatePickerComponent,
        FormsModule,
        CardComponent,
        CardHeaderComponent,
        CardBodyComponent,
        InputSeparatorComponent,
        NumericTextBoxComponent,
        SuffixTemplateDirective,
        DateTimePickerComponent,
        TextAreaComponent,
        ButtonComponent,
        TextBoxComponent,
        TimePickerComponent,
        TooltipDirective,
        DropDownListComponent,
        ExpansionPanelComponent,
        ExpansionPanelTitleDirective,
        GridComponent,
        SelectionDirective,
        CellTemplateDirective,
        ColumnComponent,
        FooterTemplateDirective,
        HeaderTemplateDirective,
        DialogModalApp,
        SkipTabOnReadonlyDirective
    ],
  providers: [MyProdPksService],
})
export class UpdateProduksiPksModule { }
