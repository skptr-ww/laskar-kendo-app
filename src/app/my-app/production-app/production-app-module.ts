import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductionApp } from './production-app';
import {RouterModule} from '@angular/router';
import {
  DrawerComponent,
  DrawerContainerComponent,
  DrawerContentComponent,
  DrawerHeaderTemplateDirective,
  DrawerItemTemplateDirective,
  TabContentDirective,
  TabStripComponent,
  TabStripTabComponent,
  TabTitleDirective
} from '@progress/kendo-angular-layout';
import {PopupmsgApp} from '../popupmsg-app';
import {SVGIconComponent} from '@progress/kendo-angular-icons';
import {ProductionService} from './production.service';
import {Dashboard} from './dashboard/dashboard';
import { GridDailyDeliveryTbs } from './component-app/grid-daily-delivery-tbs';
import {
  CellTemplateDirective,
  ColumnComponent, DetailTemplateDirective,
  ExpandDetailsDirective, FooterTemplateDirective,
  GridComponent,
  HeaderTemplateDirective, SelectionDirective
} from '@progress/kendo-angular-grid';
import { GridMonthlyDeliveryTbs } from './component-app/grid-monthly-delivery-tbs';
import {DeliveryTbsModule} from './delivery-tbs/delivery-tbs-module';
import {ButtonComponent} from '@progress/kendo-angular-buttons';
import {TooltipDirective} from '@progress/kendo-angular-tooltip';
import {DailyPanenTbsModule} from './daily-panen-tbs/daily-panen-tbs-module';
import { GridDailyDeliveryPhkTiga } from './component-app/grid-daily-delivery-phk-tiga';
import { GridMonthlyDeliveryPhkTiga } from './component-app/grid-monthly-delivery-phk-tiga';



@NgModule({
  declarations: [
    ProductionApp,
    Dashboard,
    GridDailyDeliveryTbs,
    GridMonthlyDeliveryTbs,
    GridDailyDeliveryPhkTiga,
    GridMonthlyDeliveryPhkTiga,
  ],
  imports: [
    RouterModule.forChild([
      {
        path: '', component: ProductionApp,
        children: [
          // {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
          {path: 'dashboard', component: Dashboard},
          {
            path: 'delivery-tbs',
            loadChildren: () => import('./delivery-tbs/delivery-tbs-module').then(m => m.DeliveryTbsModule)
          },
          {
            path: 'daily-panen',
            loadChildren: () => import('./daily-panen-tbs/daily-panen-tbs-module').then(m => m.DailyPanenTbsModule)
          },
          {
            path: 'target-tbs',
            loadChildren: () => import('./target-tbs-app/target-tbs-app-module').then(m => m.TargetTbsAppModule)
          },
        ]
      }
    ]),
    CommonModule,
    DrawerComponent,
    DrawerContainerComponent,
    DrawerContentComponent,
    DrawerHeaderTemplateDirective,
    DrawerItemTemplateDirective,
    PopupmsgApp,
    SVGIconComponent,
    DeliveryTbsModule,
    TabStripComponent,
    TabStripTabComponent,
    TabTitleDirective,
    TabContentDirective,
    GridComponent,
    ExpandDetailsDirective,
    ColumnComponent,
    HeaderTemplateDirective,
    CellTemplateDirective,
    FooterTemplateDirective,
    DetailTemplateDirective,
    SelectionDirective,
    ButtonComponent,
    TooltipDirective,
    DailyPanenTbsModule
  ],
  exports: [
  ],
  providers: [ProductionService]
})

export class ProductionAppModule { }
