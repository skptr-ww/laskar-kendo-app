import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {CurrDateClass} from '../../../my-app.class';
import {DeliveryDailyTbsClass, ValueDeliveryDailyTbsClass} from '../production-app.class';
import {DeliveryTbsReportClass, ValueDeliveryTbsReportClass} from '../delivery-tbs/delivery-tbs.class';

@Component({
  selector: 'app-grid-daily-delivery-tbs',
  standalone: false,
  template: `
    <kendo-grid [data]="data.value"
                [height]="heightGrid"
                [kendoGridExpandDetailsBy]="expandDetailsBy"
                [loading]="isLoadingGrid2"
                [(expandedDetailKeys)]="expandedDetailKeys"
                class="sh-icon">
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Tanggal</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="text-center font-grid-value  sh-text">{{ dataItem._id}}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200"
               [style]="{'width': '100%', 'text-align': 'center'}">
            TOTAL
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Kebun</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.tot_brt_kbn | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200">
            {{data.total_brt_kbn | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Pabrik</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.tot_brt_nto | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200">
            {{data.total_brt_nto | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Sortasi</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.tot_sort_kg | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200">
            {{data.total_sort_kg | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">%</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          @if(dataItem.avg_sort_pr >= 5) {
            <div class="text-center font-grid-value font-bold sh-text text-orange-500">{{ dataItem.avg_sort_pr | number: '0.1-1' }}</div>
          }@else {
            <div class="text-center font-grid-value font-bold sh-text text-green-500">{{ dataItem.avg_sort_pr | number: '0.1-1' }}</div>
          }
<!--          <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.avg_sort_pr | number: '0.1-1' }}</div>-->
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200">
            {{data.avg_sort_pr | number: '0.1-1' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Jmlh</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.size | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200">
            {{data.count | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
<!--      ========> Detail-->
      <ng-template kendoGridDetailTemplate let-dataItem>
        <section id="sub-grid">
          @if (dataItem.items) {
            <kendo-grid [data]="dataItem.items">
              <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#757575'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-white" [style]="{width: '200%'}">SPB Kbn</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="text-center font-grid-value  sh-text">{{ dataItem.spb_kbn}}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-green-200"
                       [style]="{'width': '100%', 'text-align': 'center'}">
                    TOTAL
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="30"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#F3E5F5'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-white" [style]="{width: '100%'}">Ve Id</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="text-center font-grid-value  sh-text">{{ dataItem.ve_id}}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-green-200"
                       [style]="{'width': '100%', 'text-align': 'center'}">
<!--                    TOTAL-->
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#F3E5F5'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff',  'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-white" [style]="{width: '100%'}">Kebun</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="text-right font-grid-value sh-txt">{{ dataItem.brt_tot_kbn | number: '0.0-0' }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                                      {{dataItem.tot_brt_kbn | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#F3E5F5'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff',  'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Pabrik</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="text-center font-grid-value sh-txt">{{ dataItem.brt_nto | number: '0.0-0' }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-white">
                                      {{dataItem.tot_brt_nto | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#F3E5F5'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff',  'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Sortasi</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="text-center font-grid-value sh-txt">
                    {{ dataItem.sort_kg | number: '0.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-green-200">
                    {{data.total_sort_kg | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                                 [headerStyle]="{'background-color': '#FF7043', 'color': '#F3E5F5'}"
                                 [footerStyle]="{'background-color': '#BF360C', 'color': '#fff',  'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">%</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  @if(dataItem.sort_pr >= 5) {
                    <div class="text-center font-grid-value sh-text text-orange">
                      {{ dataItem.sort_pr | number: '0.1-1' }}
                    </div>
                  } @else {
                    <div class="text-center font-grid-value sh-text text-green-500">
                      {{ dataItem.sort_pr | number: '0.1-1' }}
                    </div>
                  }
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-green-200">
                    {{data.avg_sort_pr | number: '0.1-1' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
            </kendo-grid>
          }
        </section>
      </ng-template>
    </kendo-grid>

  `,
  styleUrl: '../../my-grid-style.css',
})
export class GridDailyDeliveryTbs implements OnInit {
  @Input() data: DeliveryTbsReportClass = new DeliveryTbsReportClass();
  @Input() isLoadingGrid2: boolean = false;
  @Input() heightGrid: number = 310;
  @Input() selectedKeys: number[] = [];
  @Output() onSelectedMonthlyKeys: EventEmitter<any> = new EventEmitter();
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());

  public expandedDetailKeys: number[] = [1];

  constructor() {


  }

  ngOnInit() {
    // console.log('Halloooooooooooooooooooooooooooooooooo', this.data)
    let rowData = this.data.value.length;
    const headerHeight = document.querySelector('header')?.offsetHeight || 0;
    const footerHeight = document.querySelector('footer')?.offsetHeight || 0;
    const contentHeight = window.innerHeight;
    // console.log('contentHeight', contentHeight, rowData);
    if(rowData > 0) {
      this.heightGrid = this.CalculateGridHeight(this.data.value.length);
    } else {
      this.heightGrid = 130;
    }
    // this.heightGrid = this.calculateGridHeight(this.data.value.length, contentHeight);
    // console.log('calculated heightGrid', this.heightGrid);
  }



  CalculateGridHeight(rowCount: number): number {
    // Data point: 12 baris → 530px, 6 baris → 310px
    // Linear: height = (rowCount * slope) + intercept
    let value = 0;
    let slope: number;
    slope = (530 - 310) / (12 - 6); // (220 / 6) = 36.67
    const intercept = 530 - (12 * slope); // 530 - 440 = 90
    value = Math.round(rowCount * slope + intercept);
    if(rowCount <= 2) {
      value = (300 * rowCount) / 1.5;
    }

    return value
  }

  public expandDetailsBy = (dataItem: ValueDeliveryTbsReportClass): string => {
    return dataItem._id;
  };

}
