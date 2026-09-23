import {Component, EventEmitter, Input, Output} from '@angular/core';
import {
  DailyTbsPhkTigaClass,
  ItemsDailyTbsPhkTigaClass,
  listItemsDailyTbsPhkTigaClass
} from '../../tbs-phk-tiga/lsk-phk-tiga.class';
import {SHORT_MONTH_STR} from '../../../../assets/options';
import {ValueDeliveryTbsReportClass} from '../delivery-tbs/delivery-tbs.class';

@Component({
  selector: 'app-grid-daily-delivery-phk-tiga',
  standalone: false,
  template: `
    <kendo-grid
      [data]="data.items"
      [selectable]="{mode: 'single'}"
      [(selectedKeys)]="selectedMonthKeys"
      (selectionChange)="OnSelectedMonthlyKeys($event)"
      [kendoGridExpandDetailsBy]="expandDetailsBy"
      [(expandedDetailKeys)]="expandedDetailKeys"
      [loading]="isLoadingGrid4"
      kendoGridSelectBy class="shadow-xl sh-icon">
      <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                         [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Tanggal</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="text-center font-grid-value  sh-text">{{dataItem.tgl_msk | date: 'dd-MM' }}</div>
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
                         [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff','overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Neto 1</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem>
          <div class="text-right font-grid-value sh-txt">{{ dataItem.tot_brt_nto + dataItem.tot_sort_kg | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200"
               [style]="{'width': '100%', 'text-align': 'center'}">
            {{data.total_brt_nto + data.total_sort_kg | number: '0.0-0'}}
            <!--                        {{listData.total_tbs | number: '0.0-0' }}-->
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
          <div class="text-right font-grid-value sh-txt">
            {{ dataItem.tot_sort_kg | number: '0.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200"
               [style]="{'width': '100%', 'text-align': 'center'}">
            {{data.total_sort_kg | number: '0.0-0'}}
            <!--                        {{listData.total_tbs | number: '0.0-0' }}-->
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
          <div class="text-right font-grid-value sh-txt">{{ dataItem.tot_brt_nto | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-green-200"
               [style]="{'width': '100%', 'text-align': 'center'}">
            {{data.total_brt_nto | number: '0.0-0'}}
            <!--                        {{listData.total_tbs | number: '0.0-0' }}-->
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
            <div class="text-center font-grid-value  sh-text text-green-500">
              {{ dataItem.avg_sort_pr | number: '0.1-1' }}
            </div>
          }
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-header text-center text-green-200">
            {{ data.avg_sort_pr | number: '0.1-1' }}

            <!--                        {{listData.total_tbs | number: '0.0-0' }}-->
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
          <div class="text-center fquicksand-400  sh-txt">{{ dataItem.size | number: '0.0-0' }}</div>
        </ng-template>
        <ng-template kendoGridFooterTemplate let-dataItem>
          <div class="sh-text font-grid-header text-center text-green-200">
            {{data.total_size | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <ng-template kendoGridDetailTemplate let-dataItem>
        <section id="sub-grid">
          @if (dataItem.items) {
            <kendo-grid [data]="dataItem.items" class="sh-icon">
              @if(!isMobile()) {
                <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="50" filter="text" field="id_splr"
                                   [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class=" sh-txt font-grid-header text-center" [style]="{width: '100%'}"><span
                      class="sh-text text-orange-500 font-grid-header">Id</span></div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem>
                    <div class="text-center font-grid-value sh-txt">{{ dataItem.id_splr }}</div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-center text-orange-500"
                         [style]="{'width': '200%', 'text-align': 'center'}">
                      TOTAL - {{dataItem.size | number: '0.0-0'}}
                    </div>
                  </ng-template>
                </kendo-grid-column>
              }

              <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="100" filter="text" field="nm_splr"
                                 [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class=" sh-txt fquicksand-500 text-center" [style]="{width: '100%'}"><span
                    class="sh-text font-grid-header text-orange-500">Nama Supplier</span></div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="text-center font-grid-value  sh-txt">{{ dataItem.nm_splr }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-center text-orange-500"
                       [style]="{'width': '200%', 'text-align': 'center'}">
                    <!--                    TOTAL-->
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="50" filter="text" field="nm_splr"
                                 [filterable]="false"
                                 [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class=" sh-txt text-center" [style]="{width: '100%'}"><span
                    class="sh-text font-grid-header text-orange-500">NTO TBS</span></div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="font-grid-value  sh-txt text-right">{{ dataItem.brt_nto | number: '1.0-0' }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-orange-500">
                    {{dataItem.tot_brt_nto | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="70" filter="text" field="nm_splr"
                                 [filterable]="false"
                                 [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class=" sh-txttext-center" [style]="{width: '100%'}"><span
                    class="sh-text font-grid-header text-orange-500">Sortasi</span></div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem>
                  <div class="grid grid-cols-3 gap-4">
                    <div class=" font-grid-value  sh-txt text-right col-span-2">{{ dataItem.sort_kg | number: '1.0-0' }}&nbsp;&nbsp;Kg</div>
                    @if(dataItem.sort_pr >= 5) {
                      <div class="font-grid-value  sh-text test-left text-orange-400">{{ dataItem.sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }@else {
                      <div class="font-grid-value  sh-text test-left text-green-400">{{ dataItem.sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="grid grid-cols-3 gap-4">
                    <div class="font-grid-footer  sh-text text-right col-span-2 text-orange-500">{{ dataItem.tot_sort_kg | number: '1.0-0' }}&nbsp;&nbsp;Kg</div>
                    @if(dataItem.avg_sort_pr >= 5) {
                      <div class="font-grid-footer  sh-text test-left text-orange-400">{{ dataItem.avg_sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }@else {
                      <div class="font-grid-footer  sh-text test-left text-green-400">{{ dataItem.avg_sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }
                  </div>
                </ng-template>
              </kendo-grid-column>
              @if(!isMobile()) {
                <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="70" filter="text" field="ve_id"
                                   [filterable]="false"
                                   [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class=" sh-txt text-center" [style]="{width: '100%'}"><span
                      class="sh-text font-grid-header  text-orange-500">Truck Id</span></div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem>
                    <div class=" font-grid-value  sh-txt text-center">{{ dataItem.ve_id }}</div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-center text-green-200"
                         [style]="{'width': '200%', 'text-align': 'center'}">
                      <!--                    TOTAL-->
                    </div>
                  </ng-template>
                </kendo-grid-column>
              }

            </kendo-grid>
          }
        </section>
      </ng-template>

    </kendo-grid>
  `,
  styleUrl: '../../my-grid-style.css',
})
export class GridDailyDeliveryPhkTiga {
  @Input() data: DailyTbsPhkTigaClass = new DailyTbsPhkTigaClass();
  @Input() isLoadingGrid4: boolean = false;
  @Input() selectedMonthKeys: number[] = [];
  @Output() onSelectedMonthlyKeys: EventEmitter<any> = new EventEmitter();

  public expandedDetailKeys: number[] = [1];

  public OnSelectedMonthlyKeys(event: any) {
    console.log('divisi', this.data._id);
    console.log('event', event);
    let _index = event.selectedRows[0].index;
    console.log('index', _index);
  }

  public expandDetailsBy = (dataItem: ItemsDailyTbsPhkTigaClass): Date => {
    return dataItem.tgl_str_msk;
  };

  public isMobile(): boolean {
    return window.innerWidth <= 4801;
  }



  protected readonly listMonth = SHORT_MONTH_STR;
}
