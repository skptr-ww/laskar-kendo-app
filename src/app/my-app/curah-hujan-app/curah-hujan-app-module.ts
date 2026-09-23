import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {CurahHujanApp} from './curah-hujan-app';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../my-header';
import {PopupmsgApp} from '../popupmsg-app';
import {ComboBoxComponent, DropDownListComponent} from '@progress/kendo-angular-dropdowns';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  CellTemplateDirective,
  ColumnComponent,
  GridComponent,
  HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';
import {ButtonComponent, ButtonGroupComponent} from '@progress/kendo-angular-buttons';
import {DatePickerComponent} from '@progress/kendo-angular-dateinputs';
import {
  DialogActionsComponent,
  DialogComponent,
  DialogTitleBarComponent,
  WindowCloseActionDirective,
  WindowComponent,
  WindowMinimizeActionDirective,
  WindowRestoreActionDirective,
  WindowTitleBarComponent,
  WindowModule
} from '@progress/kendo-angular-dialog';
import {NumericTextBoxComponent, TextAreaComponent} from '@progress/kendo-angular-inputs';
import { CurahHujanYearlyChart } from './curah-hujan-yearly-chart';
import { CurahHujanMonthlyChart } from './curah-hujan-monthly-chart';
import {
  CategoryAxisComponent,
  CategoryAxisItemComponent,
  ChartComponent,
  SeriesComponent, SeriesItemComponent, SeriesTooltipComponent, ValueAxisComponent, ValueAxisItemComponent
} from '@progress/kendo-angular-charts';



@NgModule({
  declarations: [
    CurahHujanApp,
    CurahHujanYearlyChart,
    CurahHujanMonthlyChart
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: CurahHujanApp}
    ]),
    CommonModule,
    MyHeader,
    PopupmsgApp,
    ComboBoxComponent,
    FormsModule,
    CellTemplateDirective,
    ColumnComponent,
    GridComponent,
    HeaderTemplateDirective,
    SelectionDirective,
    ButtonComponent,
    DropDownListComponent,
    DatePickerComponent,
    DialogActionsComponent,
    DialogComponent,
    DialogTitleBarComponent,
    NumericTextBoxComponent,
    TextAreaComponent,
    ReactiveFormsModule,
    WindowCloseActionDirective,
    WindowComponent,
    WindowMinimizeActionDirective,
    WindowRestoreActionDirective,
    WindowTitleBarComponent,
    WindowModule,
    CategoryAxisComponent,
    CategoryAxisItemComponent,
    ChartComponent,
    SeriesComponent,
    SeriesItemComponent,
    ValueAxisComponent,
    ValueAxisItemComponent,
    SeriesTooltipComponent,
    ButtonGroupComponent
  ]
})
export class CurahHujanAppModule { }
