import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { ListDailyPanenByMonthYearClass } from '../production-app.class';
import {MyAppService} from '../../../my-app.service';
import {ProductionService} from '../production.service';
import {CurrDateClass} from '../../../my-app.class';

@Component({
  selector: 'app-grid-list-daily-panen',
  standalone: false,
  template: `
    <div class="mt-3">
      <kendo-grid [data]="listData.items"
                  [selectable]="{mode: 'single'}"
                  [(selectedKeys)]="selectedMonthlyKeys"
                  (selectionChange)="OnSelectedMonthlyKeys($event)"
                  [height]="heightGrid"
                  [loading]="isLoadingGrid3"
                  kendoGridSelectBy class="shadow-xl sh-icon">
        <kendo-grid-column [headerClass]="'text-center'" [width]="10"
                           [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                           [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
          <ng-template kendoGridHeaderTemplate>
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">NO</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
            <div class="text-center font-grid-value  sh-text">{{ rowIndex + 1 }}</div>
          </ng-template>
          <ng-template kendoGridFooterTemplate>
            <div class="sh-text font-grid-footer text-center text-green-200"
                 [style]="{'width': '200%', 'text-align': 'center'}">
              TOTAL
            </div>
          </ng-template>
        </kendo-grid-column>
        <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                           [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                           [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
          <ng-template kendoGridHeaderTemplate>
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Tanggal</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem>
            <div class="text-center font-grid-value sh-txt">{{ dataItem.tgl_pn | date: 'dd MMM yyyy' }}</div>
          </ng-template>
          <ng-template kendoGridFooterTemplate>
            <div class="sh-text font-grid-footer text-center text-green-200"
                 [style]="{'width': '200%', 'text-align': 'center'}">
              <!--                    TOTAL-->
            </div>
          </ng-template>
        </kendo-grid-column>
        <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                           [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                           [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
          <ng-template kendoGridHeaderTemplate>
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Total Tbs</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem>
            <div class="text-center font-grid-value sh-txt">{{ dataItem.tot_tbs | number: '0.0-0' }}</div>
          </ng-template>
          <ng-template kendoGridFooterTemplate>
            <div class="sh-text font-grid-footer text-center text-green-200">
              {{listData.total_tbs | number: '0.0-0' }}
            </div>
          </ng-template>
        </kendo-grid-column>
        <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                           [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
          <ng-template kendoGridHeaderTemplate>
            <div class="font-bold sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Total Pemanen</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem>
            <div class="text-center font-grid-value sh-txt">{{ dataItem.tot_pemanen | number: '0.0-0' }}</div>
          </ng-template>
          <ng-template kendoGridFooterTemplate>
            <div class="sh-text font-grid-footer text-center text-green-200">
              <!--              {{ listData.total_tbs | number: '0.0-0' }}-->
            </div>
          </ng-template>
        </kendo-grid-column>

      </kendo-grid>
    </div>
  `,
  styleUrl: `../../my-grid-style.css`,
})
export class GridListDailyPanenComponent implements OnInit {
  @Input() listData: ListDailyPanenByMonthYearClass = new ListDailyPanenByMonthYearClass();
  @Input() isLoadingGrid3: boolean = false;
  @Input() selectedMonthlyKeys: number[] = [];
  @Input() heightGrid: number = 0;
  @Output() valueChange = new EventEmitter<any>();


  constructor(
    public myAppService: MyAppService,
    public myProdService: ProductionService
  ) {


  }

  ngOnInit() {
    this.heightGrid = this.CalculateGridHeight(this.listData.items.length);
  }

  CalculateGridHeight(rowCount: number): number {
    // Data point: 12 baris → 530px, 6 baris → 310px
    // Linear: height = (rowCount * slope) + intercept
    let value = 0;

    const slope = (530 - 310) / (12 - 6); // (220 / 6) = 36.67
    const intercept = 530 - (12 * slope); // 530 - 440 = 90
    value = Math.round(rowCount * slope + intercept);
    if(rowCount <= 2) {
      value = (300 * rowCount) / 1.5;
    }
    return value
  }


  public OnSelectedMonthlyKeys(event: any) {
    console.log('OnSelectedMonthlyKeys', event);
    let options = {
      id: "grid-list-daily-panen",
      dataSelected: event.selectedRows[0].dataItem,
      rowKeys: this.selectedMonthlyKeys,
    }
    const _currDate = event.selectedRows[0].dataItem.tgl_pn;
    this.myProdService.currDate = new CurrDateClass(new Date(_currDate));
    this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.myAppService.company);
    this.valueChange.emit(options);
  }
}
