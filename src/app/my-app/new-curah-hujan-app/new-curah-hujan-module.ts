import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewCurahHujanComponent } from './new-curah-hujan.component';
import {NewCurahHujanService} from './new-curah-hujan.service';
import {RouterModule} from '@angular/router';
import {MyHeader} from '../my-header';
import {PopupmsgApp} from '../popupmsg-app';
import {ComboBoxComponent, DropDownListComponent} from '@progress/kendo-angular-dropdowns';
import {FormsModule} from '@angular/forms';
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
  DialogTitleBarComponent, WindowCloseActionDirective,
  WindowComponent, WindowMinimizeActionDirective, WindowRestoreActionDirective, WindowTitleBarComponent
} from '@progress/kendo-angular-dialog';
import {NumericTextBoxComponent, TextAreaComponent} from '@progress/kendo-angular-inputs';
import { NewCurahHujanMonthlyChart } from './new-curah-hujan-monthly.chart';
import { NewCurahHujanYearlyChart } from './new-curah-hujan-yearly.chart';
import {
  CategoryAxisComponent,
  CategoryAxisItemComponent,
  ChartComponent,
  SeriesComponent, SeriesItemComponent, SeriesTooltipComponent, ValueAxisComponent, ValueAxisItemComponent
} from '@progress/kendo-angular-charts';



@NgModule({
  declarations: [
    NewCurahHujanComponent,
    NewCurahHujanMonthlyChart,
    NewCurahHujanYearlyChart
  ],
  imports: [
    RouterModule.forChild([
      {path: '', component: NewCurahHujanComponent}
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
    DropDownListComponent,
    ButtonComponent,
    DatePickerComponent,
    DialogActionsComponent,
    DialogComponent,
    DialogTitleBarComponent,
    NumericTextBoxComponent,
    TextAreaComponent,
    WindowComponent,
    WindowTitleBarComponent,
    WindowRestoreActionDirective,
    WindowCloseActionDirective,
    WindowMinimizeActionDirective,
    ButtonGroupComponent,
    CategoryAxisComponent,
    CategoryAxisItemComponent,
    ChartComponent,
    SeriesComponent,
    SeriesItemComponent,
    SeriesTooltipComponent,
    ValueAxisComponent,
    ValueAxisItemComponent
  ],
  providers: [NewCurahHujanService]
})
export class NewCurahHujanModule { }
