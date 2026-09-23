import {Component, EventEmitter, Input, Output} from '@angular/core';
import {SHORT_MONTH_STR} from '../../../../assets/options';
import {MonthlyDeliveryClass} from '../delivery-tbs/delivery-tbs.class';

@Component({
  selector: 'app-grid-monthly-delivery-tbs',
  standalone: false,
  template: `
    <section id="grid-delivery-tbs">
      <div>
        <div class="ft-monserrat-16 text-center text-orange-500 sh-text">{{header}}</div>
        <div class="mt-3">
          <kendo-grid [data]="data.value"
                      [selectable]="{mode: 'single'}"
                      [(selectedKeys)]="selectedMonthKeys"
                      (selectionChange)="OnSelectedMonthlyKeys($event)"
                      [loading]="isLoadingGrid1"
                      kendoGridSelectBy class="shadow-xl sh-icon">
            <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                               [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Bulan</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                <div class="text-center font-grid-value  sh-text">{{ listMonth[dataItem.month] }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200"
                     [style]="{'width': '200%', 'text-align': 'center'}">
                  TOTAL
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                               [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Kebun</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-right font-grid-value sh-txt sm:text-sm">{{ dataItem.tot_brt_kbn | number: '0.0-0' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-footer text-center text-green-200">

                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                               [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Neto 1</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-right font-grid-value sh-txt">{{ dataItem.tot_brt_nto_1 | number: '0.0-0' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-footer text-right text-green-200">
                                          {{data.total_brt_nto_1 | number: '0.0-0' }}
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
                <div class="text-right font-grid-value  sh-txt">
                  {{ dataItem.tot_sort_kg | number: '0.0-0' }}
                </div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-footer text-right text-green-200">
                                          {{data.total_sort_kg | number: '0.0-0' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                               [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Neto 2</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-right font-grid-value sh-txt">{{ dataItem.tot_brt_nto_2 | number: '0.0-0' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-right text-green-200">
                                          {{data.total_brt_nto_1 - data.total_sort_kg | number: '0.0-0' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                               [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff',  'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Sort %</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                @if(dataItem.avg_sort_pr >= 5) {
                  <div class="text-center font-grid-value sh-text text-orange">
                    {{ dataItem.avg_sort_pr | number: '0.1-1' }}
                  </div>
                } @else {
                  <div class="text-center font-grid-value sh-text text-green-500">
                    {{ dataItem.avg_sort_pr | number: '0.1-1' }}
                  </div>
                }
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
<!--                                          {{data.total_sort_kg/data.value.length | number: '0.0-0' }}-->
                </div>
              </ng-template>
            </kendo-grid-column>
          </kendo-grid>
        </div>

      </div>
    </section>

  `,
  styleUrl: '../../my-grid-style.css',
})
export class GridMonthlyDeliveryTbs {
  @Input() data: MonthlyDeliveryClass = new MonthlyDeliveryClass();
  @Input() isLoadingGrid1: boolean = false;
  @Input() header: string = "Monthly Delivery TBS";
  @Input() selectedMonthKeys: number[] = [];
  @Output() onSelectedMonthlyKeys: EventEmitter<any> = new EventEmitter();

  protected readonly listMonth = SHORT_MONTH_STR;

  constructor() {

  }

  public OnSelectedMonthlyKeys(event: any) {
    console.log('divisi', this.data._id);
    console.log('event', event);
    let _index = event.selectedRows[0].index;
    console.log('index', _index);
  }
}
