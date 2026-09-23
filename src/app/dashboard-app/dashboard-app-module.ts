import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyDashboardApp } from './my-dashboard-app';
import { RouterModule } from '@angular/router';
import { ChartsModule } from '@progress/kendo-angular-charts';
import {SVGIconComponent} from "@progress/kendo-angular-icons";
import {TooltipDirective} from '@progress/kendo-angular-tooltip';
import {
  CellTemplateDirective,
  ColumnComponent, DetailTemplateDirective, ExpandDetailsDirective, FooterTemplateDirective,
  GridComponent,
  HeaderTemplateDirective, SelectionDirective
} from "@progress/kendo-angular-grid";
import {DashboardService} from './dashboard.service';
import { MonthlyTbsByYear } from './monthly-tbs-by-year';
import { DailyTbsByMonthYear } from './daily-tbs-by-month-year';
import {ButtonComponent, ButtonGroupComponent} from '@progress/kendo-angular-buttons';
import { DailyTbsByDivisiMonthYear } from './daily-tbs-by-divisi-month-year';
import {
  CardBodyComponent,
  CardComponent, CardHeaderComponent,
  TabContentDirective,
  TabStripComponent,
  TabStripTabComponent,
  TabTitleDirective
} from "@progress/kendo-angular-layout";
import { DivisiDailyTbsByMonthYear } from './divisi-daily-tbs-by-month-year';
import { PksProsesOlahComopnent } from './pks-proses-olah-comopnent';
import {
  DialogComponent, WindowCloseActionDirective,
  WindowComponent,
  WindowMaximizeActionDirective, WindowMinimizeActionDirective, WindowRestoreActionDirective,
  WindowTitleBarComponent
} from "@progress/kendo-angular-dialog";
import {CalendarComponent, DatePickerComponent, DateTimePickerComponent} from "@progress/kendo-angular-dateinputs";
import {FormsModule} from '@angular/forms';
import {MonthlyTbsByYearPrint} from "../my-print-app/monthly-tbs-by-year-print";
import {MonthlyTbsByYearExcel} from '../my-print-app/monthly-tbs-by-year-excel';

@NgModule({
  declarations: [
    MyDashboardApp,
    MonthlyTbsByYear,
    DailyTbsByMonthYear,
    DailyTbsByDivisiMonthYear,
    DivisiDailyTbsByMonthYear,
    PksProsesOlahComopnent
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: MyDashboardApp}
    ]),
    CommonModule,
    ChartsModule,
    SVGIconComponent,
    TooltipDirective,
    GridComponent,
    CellTemplateDirective,
    ColumnComponent,
    HeaderTemplateDirective,
    FooterTemplateDirective,
    SelectionDirective,
    ButtonComponent,
    ButtonGroupComponent,
    TabStripComponent,
    TabStripTabComponent,
    TabTitleDirective,
    TabContentDirective,
    ExpandDetailsDirective,
    DetailTemplateDirective,
    DialogComponent,
    WindowComponent,
    WindowTitleBarComponent,
    WindowMaximizeActionDirective,
    WindowCloseActionDirective,
    WindowRestoreActionDirective,
    WindowMinimizeActionDirective,
    CardComponent,
    CardHeaderComponent,
    CardBodyComponent,
    CalendarComponent,
    FormsModule,
    DateTimePickerComponent,
    DatePickerComponent,
    MonthlyTbsByYearPrint,
    MonthlyTbsByYearExcel
  ],
  providers: [DashboardService],

})
export class DashboardAppModule { }
