import {Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges} from '@angular/core';
import {CurrDateClass, MyTabSelectionClass} from '../my-app.class';
import {DashboardService} from './dashboard.service';
import {FULL_MONTH_STR, SHORT_MONTH_STR} from '../../assets/options';
import {HttpClient} from '@angular/common/http';
import {SummaryDataClass, SummaryTbsByDayYearMonthClass, SummaryTbsByYearClass} from './my-dashboard.class';
import {SelectEvent} from '@progress/kendo-angular-layout';
import {interval, Subscription} from 'rxjs';
import {MyAppService} from '../my-app.service';

@Component({
  selector: 'app-daily-tbs-by-month-year',
  standalone: false,
  template: `
    <kendo-tabstrip (tabSelect)="onTabChange($event)">
<!-- ===== DAILY TBS MONTH YEAR ===== -->
      <kendo-tabstrip-tab [selected]="myTabSelection[0].isSelected" [title]="myTabSelection[0].title">
        <ng-template kendoTabTitle>
          @if(myTabSelection[0].isSelected) {
            <div class="text-center text-orange-600 font-tab-header sh-text">DAILY TBS&nbsp;
              <span class="text-yellow-500 sh-text">{{FULL_MONTH_STR[currDate.month]}}</span>&nbsp;
              <span class="text-green-500">{{currDate.year }}</span>
            </div>
          }@else {
            <div class=" font-tab-header sh-text">DAILY TBS
              <span class="sh-text">{{FULL_MONTH_STR[currDate.month]}}</span>&nbsp;
              <span class="sh-text">{{currDate.year }}</span>.

            </div>
          }

        </ng-template>
        <ng-template kendoTabContent>
          <div class="mt-4">
            <kendo-grid [data]="listSummaryTbsByDayYearMonth"
                        [selectable]=" {mode: 'single'}"
                        [(selectedKeys)]="selectedKeysGrid2"
                        [loading]="isLoadingGrid"
                        [height]="460"
                        kendoGridSelectBy class="shadow-xl">
              <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
                       [style]="{width: '100%'}">Month
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="text-center font-grid-value  sh-text text-yellow-500">{{ dataItem.tgl_bln_mas }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text fmontserrat-400 text-right text-white font-grid-header">
                    TOTAL
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Div I
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="font-grid-value  sh-text text-right">
                    {{ dataItem.divisi.gms.tot_brt_nto  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ summaryData.total_gms | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Div II
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="font-grid-value  sh-text text-right">
                    {{ dataItem.divisi.gmd.tot_brt_nto  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ summaryData.total_gmd | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Div III
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="font-grid-value  sh-text text-right">
                    {{ dataItem.divisi.gmt.tot_brt_nto  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ summaryData.total_gmt | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">
                    Total Div
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="font-grid-value  sh-text text-right">
                    {{ dataItem.total_brt_nto | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ summaryData.total_div | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">
                    Pihak III
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="font-grid-value  sh-text text-right">
                    {{ dataItem.divisi.phk3.tot_brt_nto  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ summaryData.total_phk3 | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              @if (!isMobile) {
                <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text text-center text-white font-grid-header" [style]="{width: '100%'}">Grand
                      Total
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div
                      class="font-grid-value  sh-text text-right text-orange-400">{{ dataItem.divisi.phk3.tot_brt_nto + dataItem.total_brt_nto  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{  summaryData.grand_total| number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
              }

            </kendo-grid>

          </div>
        </ng-template>
      </kendo-tabstrip-tab>
      <!-- ===== DIVISI I ===== -->
      <kendo-tabstrip-tab [selected]="myTabSelection[1].isSelected" [title]="myTabSelection[1].title">
        <ng-template kendoTabTitle>
          @if(myTabSelection[1].isSelected) {
            <div class="fmontserrat-400 font-tab-header sh-text">DIVISI <span class="text-green-500">SATU</span></div>
          }@else {
          <div class="fmontserrat-400 font-tab-header sh-text">DIVISI SATU</div>
        }
        </ng-template>
        <ng-template kendoTabContent>
          <app-divisi-daily-tbs-by-month-year [divisi]="'gms'"></app-divisi-daily-tbs-by-month-year>
        </ng-template>
      </kendo-tabstrip-tab>
      <!--        Divisi Dua-->
      <kendo-tabstrip-tab [selected]="myTabSelection[2].isSelected" [title]="myTabSelection[2].title">
        <ng-template kendoTabTitle>
          @if(myTabSelection[2].isSelected) {
            <div class="fmontserrat-400 font-tab-header sh-text">DIVISI <span class="text-green-500">DUA</span></div>
          }@else {
            <div class="fmontserrat-400 font-tab-header sh-text">DIVISI DUA</div>
          }
        </ng-template>
        <ng-template kendoTabContent>
          <app-divisi-daily-tbs-by-month-year divisi="gmd"></app-divisi-daily-tbs-by-month-year>
        </ng-template>
      </kendo-tabstrip-tab>
      <!--      Divisi Tiga-->
      <kendo-tabstrip-tab [selected]="myTabSelection[3].isSelected" [title]="myTabSelection[3].title">
        <ng-template kendoTabTitle>
          @if(myTabSelection[3].isSelected) {
            <div class="fmontserrat-400 font-tab-header sh-text">DIVISI <span class="text-green-500">TIGA</span></div>
          }@else {
            <div class="fmontserrat-400 font-tab-header sh-text">DIVISI TIGA</div>
          }
        </ng-template>
        <ng-template kendoTabContent>
          <app-divisi-daily-tbs-by-month-year divisi="gmt" [currDate]="currDate" [user]="myAppService.myUsers.nick_name"></app-divisi-daily-tbs-by-month-year>
        </ng-template>
      </kendo-tabstrip-tab>
      <!--      Pihak Ke Tiga-->
      <kendo-tabstrip-tab [selected]="myTabSelection[4].isSelected" [title]="myTabSelection[4].title">
        <ng-template kendoTabTitle>
          @if(myTabSelection[4].isSelected) {
            <div class="fmontserrat-400 font-tab-header sh-text">PIHAK <span class="text-green-500">KE TIGA</span></div>
          }@else {
            <div class="fmontserrat-400 font-tab-header sh-text">PIHAK KE TIGA</div>
          }
        </ng-template>
        <ng-template kendoTabContent>
          <app-divisi-daily-tbs-by-month-year divisi="phk3" [currDate]="currDate" [user]="myAppService.myUsers.nick_name"></app-divisi-daily-tbs-by-month-year>
        </ng-template>
      </kendo-tabstrip-tab>

    </kendo-tabstrip>





  `,
  styleUrls: ['../../app/my-app/my-grid-style.css'],
})

export class DailyTbsByMonthYear implements OnInit, OnChanges, OnDestroy{
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  @Input() user_akses: string = '';
  @Input() myTabSelection: MyTabSelectionClass[] = [];
  public listSummaryTbsByDayYearMonth: SummaryTbsByDayYearMonthClass[] = [];
  public isLoadingGrid: boolean = false;
  public isMobile = false;
  public summaryData: SummaryDataClass = new SummaryDataClass();
  public selectedKeysGrid2: number[] = [];
  private refreshSubscription!: Subscription; // simpan subscription interval

// public  totalSummary: SummaryTbsByYearClass = new SummaryTbsByYearClass();
  constructor(
    // public myDashService: DashboardService,
    public myAppService: MyAppService,
    private http: HttpClient,
  ) { }

  ngOnInit(): void {
    // console.log('myDashService', this.myDashService);
    this.RefreshData();
    this.refreshSubscription = interval(300000).subscribe(() => {
      this.RefreshData();
    });
  }

  ngOnDestroy(): void {
    // Jangan lupa unsubscribe
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  checkScreen() {
    this.isMobile = window.innerWidth <= 480; // bisa 768 untuk tablet
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      // console.log('currDate berubah');
      this.RefreshData();
    }
  }

  private createData(jml_hari: number): SummaryTbsByDayYearMonthClass[] {
    let data: SummaryTbsByDayYearMonthClass[] = [];
    let tgl = 0;
    let _tgl_bln_mas = "";
    for(let i=1; i <= jml_hari; i++) {
      tgl = i;
      if(i>=10) {
        _tgl_bln_mas =tgl.toString() + '-' + this.currDate.monthStr;
      } else {
        _tgl_bln_mas = '0' + tgl.toString() + '-' + this.currDate.monthStr;
      }
      data.push({
        _id: i,
        month: this.currDate.month,
        year: this.currDate.year,
        tgl_bln_mas: _tgl_bln_mas,
        total_brt_nto: 0,
        total_sort_kg: 0,
        avg_sort_pr: 0,
        divisi: {
          gms: {
            tot_brt_nto: 0,
            tot_sort_kg: 0,
            avg_sort_pr: 0
          },
          gmd: {
            tot_brt_nto: 0,
            tot_sort_kg: 0,
            avg_sort_pr: 0
          },
          gmt: {
            tot_brt_nto: 0,
            tot_sort_kg: 0,
            avg_sort_pr: 0
          },
          phk3: {
            tot_brt_nto: 0,
            tot_sort_kg: 0,
            avg_sort_pr: 0
          },
        }
      })
    }

    return data
  }


  RefreshData() {
    this.checkScreen();
    // console.log('RefreshData');
    let jumlahHari = 0;
    // if(this.currDate.isSameMonthAsCurrent(this.currDate.date)) {
    //   jumlahHari = this.currDate.date.getDate();
    // } else {
      jumlahHari = this.currDate.getDaysInMonth(this.currDate.year, this.currDate.month);
    // }
    if(this.currDate.isToday)
    // console.log('create Data =======',this.createData(jumlahHari));
    this.isLoadingGrid = true;
    let param = {
      collectionName: "lsk-delivery-tbs",
      year: this.currDate.year,
      month: this.currDate.month,
      user: this.user_akses
    }
    this.http.post('/mainDashboard/get-summary-tbs-by-day-year-month',param, {}).subscribe({
      next: (value: any) => {
        // console.log('SummaryTbsByDivisiDayMontYear =======',value);
        if(value.length > 0) {
          this.listSummaryTbsByDayYearMonth = this.createData(jumlahHari);
          for(let i=0; i < value.length; i++) {
            this.listSummaryTbsByDayYearMonth[i].total_brt_nto = value[i].total_brt_nto;
            this.listSummaryTbsByDayYearMonth[i].total_sort_kg = value[i].total_sort_kg;
            this.listSummaryTbsByDayYearMonth[i].divisi = value[i].divisi;
          }
          // this.listSummaryTbsByDayYearMonth = value.slice();
        } else {
          this.listSummaryTbsByDayYearMonth = [];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        // console.log('complete');
        param.collectionName = "lsk-prod-phk-3";
        this.http.post('/mainDashboard/get-summary-tbs-phk3-by-day-year-month',param, {}).subscribe({
          next: (value: any) => {
            // console.log('SummaryTbsByPhk3DayMontYear =======',value);
            if(value.length > 0) {
              // for(let i= 0; i < value.length; i++) {
              //   this.listSummaryTbsByDayYearMonth[i].divisi.phk3 = value[i].divisi.phk3;
              // }
              // console.log('this.listSummaryTbsByDayYearMonth =======',this.listSummaryTbsByDayYearMonth);
              value.forEach((element: any) => {
                // console.log('element =======',element);
                this.listSummaryTbsByDayYearMonth[element._id-1].divisi.phk3 = {tot_brt_nto: element.total_brt_nto, tot_sort_kg: element.total_sort_kg, avg_sort_pr: element.avg_sort_pr};
              })
              this.summaryData = new SummaryDataClass(this.listSummaryTbsByDayYearMonth);
              // console.log('summaryData =======',this.summaryData);
            }
            this.isLoadingGrid = false;
            this.selectedKeysGrid2 = [this.currDate.date.getDate()-1]
          }
        })
      }
    })

  }

  onTabChange(event: SelectEvent) {
    // console.log('onTabChange', event);
    this.myTabSelection.forEach(tab => {
      tab.isSelected = false;
    })
    this.myTabSelection[event.index].isSelected = true;
  }
  // protected readonly SHORT_MONTH_STR = SHORT_MONTH_STR;
  protected readonly FULL_MONTH_STR = FULL_MONTH_STR;
}


