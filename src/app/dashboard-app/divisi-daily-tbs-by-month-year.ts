import {Component, Input, OnInit, OnChanges, SimpleChanges} from '@angular/core';
import {CurrDateClass} from '../my-app.class';
import {HttpClient} from '@angular/common/http';
import {DayClass, itemsSummaryClass, SummaryDivisiByDayYearClass} from './my-dashboard.class';
import {ValueDeliveryTbsReportClass} from '../my-app/production-app/delivery-tbs/delivery-tbs.class';

@Component({
  selector: 'app-divisi-daily-tbs-by-month-year',
  standalone: false,
  template: `
    <p>
<!--      divisi-daily-tbs-by-month-year divisi {{divisi}} works!-->
      <kendo-grid [data]="data.day"
                  [selectable]="{mode: 'single'}"
                  [kendoGridExpandDetailsBy]="expandDetailsBy"
                  [(expandedDetailKeys)]="expandedDetailKeys"
                  [loading]="isLoadingGrid2"
                  [height]="500"
                  kendoGridSelectBy class="sh-icon">
        <kendo-grid-column [headerClass]="'text-center'" [width]="20"
                           [headerStyle]="{'background-color': '#1B5E20', 'color': '#F3E5F5'}"
                           [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
          <ng-template kendoGridHeaderTemplate>
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Tanggal</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
            <div class="text-center font-grid-value  sh-text">{{ dataItem.tgl_bln_mas}}</div>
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
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Berat Neto</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem>
            <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.total_brt_nto
              | number: '0.0-0' }}</div>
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
            <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.total_sort_kg | number: '0.0-0' }}</div>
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
            <div class="sh-text font-grid-header text-center text-green-200" [style]="{width: '100%'}">Jumlah</div>
          </ng-template>
          <ng-template kendoGridCellTemplate let-dataItem>
            <div class="text-center font-grid-value font-bold sh-txt">{{ dataItem.count | number: '0.0-0' }}</div>
          </ng-template>
          <ng-template kendoGridFooterTemplate>
            <div class="sh-text font-grid-footer text-center text-green-200">
<!--              {{data.count | number: '0.0-0' }}-->
            </div>
          </ng-template>
        </kendo-grid-column>
        <!--      ========> Detail-->
        <ng-template kendoGridDetailTemplate let-dataItem>
          @if(dataItem.items) {
            <kendo-grid [data]="dataItem.items" class="sh-icon">
              @if(data._id === 'phk3'){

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
              }
                <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="50"
                                   [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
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
                <kendo-grid-column [headerClass]="'text-center bg-blue-600/40'" [width]="60"
                                   [footerStyle]="{'background-color': '#0D47A1', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text font-grid-header text-center text-white" [style]="{width: '100%'}">Driver Name</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="text-center font-grid-value  sh-text">{{ dataItem.drv_nm}}</div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-center text-green-200"
                         [style]="{'width': '100%', 'text-align': 'center'}">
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
                    <div class=" font-grid-value  sh-txt text-right col-span-2"  [title]="dataItem.note" kendoTooltip>{{ dataItem.sort_kg | number: '1.0-0' }}&nbsp;&nbsp;Kg</div>
                    @if(dataItem.sort_pr >= 5) {
                      <div class="font-grid-value  sh-text test-left text-orange-400">{{ dataItem.sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }@else {
                      <div class="font-grid-value  sh-text test-left text-green-400"  [title]="dataItem.note" kendoTooltip>{{ dataItem.sort_pr | number: '1.1-1' }}&nbsp;&nbsp;%</div>
                    }
                  </div>
                </ng-template>
              </kendo-grid-column>

            </kendo-grid>
          }


        </ng-template>


      </kendo-grid>
    </p>
  `,
  styleUrl: `../my-app/my-grid-style.css`,
})
export class DivisiDailyTbsByMonthYear implements OnInit, OnChanges{
  @Input() divisi: string = '';
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  @Input() user: string = ""
  public data: SummaryDivisiByDayYearClass;
  public isLoadingGrid2: boolean = false;
  public expandedDetailKeys: number[] = [];

  constructor(
    private http: HttpClient
  ) {
    this.data = new SummaryDivisiByDayYearClass();
  }

  ngOnInit(): void {
    console.log('divisi-daily-tbs-by-month-year', this.divisi);
    this.refreshData()
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      console.log('currDate berubah');
      this.refreshData();
    }
  }



  private refreshData() {
    let param = {
      collectionName: "lsk-delivery-tbs",
      divisi: this.divisi,
      year: this.currDate.year,
      month: this.currDate.month,
      user: this.user
    }
    if(this.divisi === 'phk3') {
      param.collectionName = "lsk-prod-phk-3"
    }
    console.log('param', param);
    this.isLoadingGrid2 = true;
    this.http.post('/mainDashboard/get-summary-divisi-by-day-month-year', param, {})
      .subscribe({
        next: (value: any) => {
          console.log('value ========', param.divisi, value);
          if(value.length > 0) {
            this.data = value[0];
          } else {
            this.data = new SummaryDivisiByDayYearClass();
          }
        },
        error: error => {
          console.log(error);
        },
        complete: () => {
          console.log('complete');
          setTimeout(() => {
            this.isLoadingGrid2 = false;
          }, 500)
        }
      })

  }

  public isMobile(): boolean {
    return window.innerWidth <= 4801;
  }


  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['currDate'] && !changes['currDate'].firstChange) {
  //     // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
  //     console.log('currDate berubah');
  //     // this.RefreshData();
  //   }
  // }

  public expandDetailsBy = (dataItem: DayClass): number => {
    return dataItem._id;
  };

}
