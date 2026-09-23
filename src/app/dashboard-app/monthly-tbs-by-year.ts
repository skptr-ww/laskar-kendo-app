import {Component, Input, Output, OnInit, OnDestroy, EventEmitter, OnChanges, SimpleChanges} from '@angular/core';
import {SummaryTbsByMonthYearClass, SummaryTbsByYearClass} from './my-dashboard.class';
import {CurrDateClass, MyTabSelectionClass, YearSelectedClass} from '../my-app.class';
import {HttpClient} from '@angular/common/http';
import {interval, Observable, Subscription} from 'rxjs';
import {DashboardService} from './dashboard.service';
import {FULL_MONTH_STR} from '../../assets/options';
import {
  arrowRotateCwIcon,
  chevronLeftIcon, chevronRightIcon,
  cleanOutlineIcon,
  fileAddIcon, fileExcelIcon,
  minusIcon,
  pencilIcon,
  plusIcon, printIcon,
  saveIcon
} from '@progress/kendo-svg-icons';
import {formatStringRoundedWithCommas} from '../my-function-app/main-function';

@Component({
  selector: 'app-monthly-tbs-by-year',
  standalone: false,
  template: `
    <section id="header">
      <div class="grid grid-cols-3 gap-2">
        <div class=""></div>
        <div class="text-center text-orange-600 fmontserrat-400 ft-monserrat-16 sh-text mb-2">MONTHLY
          TBS {{ myDashService.currDate.year }}
        </div>
        <div class="justify-end flex">
          <div class="">
            <button kendoButton themeColor="info" [svgIcon]="icon.print" class="fmontserrat-400 sh-icon" title="Print Data" kendoTooltip (click)="OpenModalOverlay('print')"></button>&nbsp;&nbsp;
            <button kendoButton themeColor="success" [svgIcon]="icon.excel" class="fmontserrat-400 sh-icon" title="Export to Excel" kendoTooltip (click)="OpenModalOverlay('excel')"></button>
          </div>
        </div>
      </div>


    </section>
    <section id="grid-container">
      <kendo-tabstrip>
        <kendo-tabstrip-tab [selected]="myTabSelection[0].isSelected" [title]="myTabSelection[0].title">
          <ng-template kendoTabTitle>
            @if (myTabSelection[0].isSelected) {
              <div
                class="text-center text-orange-600 fmontserrat-400 font-tab-header sh-text">
                MONTHLY TBS&nbsp;
                <span class="text-yellow-500 sh-text">{{ FULL_MONTH_STR[currDate.month] }}</span>&nbsp;
                <span class="text-green-500">{{ currDate.year }}</span>
              </div>
            } @else {
              <div class="fmontserrat-400font-tab-header sh-text">DAILY TBS
                <span class="sh-text">{{ FULL_MONTH_STR[currDate.month] }}</span>&nbsp;
                <span class="sh-text">{{ currDate.year }}</span>.

              </div>
            }
          </ng-template>
          <ng-template kendoTabContent>
            <div class="mt-4">
              <kendo-grid
                [data]="dataSummary"
                [selectable]=" {mode: 'single'}"
                [(selectedKeys)]="selectedKeysGrid1"
                (selectedKeysChange)="SelectedKeysGrid1Change($event)"
                [loading]="isLoadingGrid1"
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
                    <div class="text-center font-grid-value  sh-text text-yellow-500">{{ dataItem.month_str }}</div>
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
                    <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">Div
                      I
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div
                      class="text-center font-grid-value  sh-text text-right">{{ dataItem.items.gms.tot_brt_nto2  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ totalSummary.total_gms | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">Div
                      II
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div
                      class=" font-grid-value  sh-text text-right">{{ dataItem.items.gmd.tot_brt_nto2 | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ totalSummary.total_gmd | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                         [style]="{width: '100%'}">Div
                      III
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div
                      class=" font-grid-value  sh-text text-right">{{ dataItem.items.gmt.tot_brt_nto2  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ totalSummary.total_gmt | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                         [style]="{width: '100%'}">
                      Total Div
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div
                      class=" font-grid-value  sh-text text-right text-green-400">{{ dataItem.total_brt_nto2 | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ totalSummary.total_div | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                         [style]="{width: '100%'}">
                      Pihak III
                    </div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div [title]="toolTipAvgTbsPhkTiga[rowIndex]" kendoTooltip
                      class="font-grid-value  sh-text text-right">{{ dataItem.items.phk3.tot_brt_nto2  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ totalSummary.total_phk3 | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                @if (!isMobile) {
                  <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                     [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                     [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                    <ng-template kendoGridHeaderTemplate>
                      <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">
                        Grand
                        Total
                      </div>
                    </ng-template>
                    <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                      <div
                        class="font-grid-value  sh-text text-right text-orange-400">{{ dataItem.items.phk3.tot_brt_nto2 + dataItem.total_brt_nto2  | number: '1.0-0' }}
                      </div>
                    </ng-template>
                    <ng-template kendoGridFooterTemplate>
                      <div class="sh-text font-grid-footer text-right text-white">
                        {{ totalSummary.grand_total | number: '0.0-0' }}
                      </div>
                    </ng-template>
                  </kendo-grid-column>
                }
              </kendo-grid>
            </div>
          </ng-template>
        </kendo-tabstrip-tab>

      </kendo-tabstrip>
    </section>

    <!--    Print Area-->
    @if (showModalOverlay) {
      <div class="modal-overlay-wrapper">
        <div class="overlay-backdrop">
          <div class="modal-container">
            @switch (showOptions) {
              @case ('print') {
                <app-monthly-tbs-by-year-print [currDate]="currDate" (onClose)="CloseModalOverlay()" [totalSummary]="totalSummary"
                                               [data]="dataSummary">
                </app-monthly-tbs-by-year-print>
              }

              @case('excel') {
                <app-monthly-tbs-by-year-excel [currDate]="currDate" (onClose)="CloseModalOverlay()" [totalSummary]="totalSummary"
                                                [data]="dataSummary">
                </app-monthly-tbs-by-year-excel>
              }
            }
<!--            <app-print-monthly-tbs-by-year [currDate]="currDate" (onClose)="CloseModalOverlay()" [totalSummary]="totalSummary"-->
<!--                                           [data]="dataSummary">-->
<!--            </app-print-monthly-tbs-by-year>-->
          </div>
        </div>
      </div>
    }
  `,
  styleUrls: ['../../app/my-app/my-grid-style.css', '../modal-overlay.css'],
})

export class MonthlyTbsByYear implements OnInit, OnChanges, OnDestroy{
  @Input() user_akses: string = '';
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  @Output() onChange = new EventEmitter<any>();
  data: SummaryTbsByMonthYearClass[] = [];
  isLoadingGrid1: boolean = false;
  listYear: YearSelectedClass[] = []
  buttonYearSelections: 'single' | 'multiple' = 'multiple';
  dataSummary: SummaryTbsByMonthYearClass[] = [];
  private monthlySummaryTbsByYear: SummaryTbsByMonthYearClass[] = [];
  private monthlySummaryTbsPhkTigaByYear: SummaryTbsByMonthYearClass[] = [];
  private refreshSubscription!: Subscription; // simpan subscription interval
  selectedKeysGrid1: number[] = [0]
  totalSummary: SummaryTbsByYearClass = new SummaryTbsByYearClass();
  isMobile = false;
  myTabSelection: MyTabSelectionClass[] = [];
  showOptions: string = 'none';
  avgTbsPhkTiga: any[] = [];
  toolTipAvgTbsPhkTiga: string[] = [];

  constructor(
    private http: HttpClient,
    public myDashService: DashboardService
  ) {
    this.http.post('/myApp/find-query', {
      collectionName: "year-panen-view",
      query: {},
    }, {}).subscribe({
      next: (response: any) => {
        //console.log('list Of Year', response);
        this.listYear = response.slice();
        this.listYear[this.listYear.length - 1].isSelected = true;
      }
    })
  }

  ngOnInit(): void {
    this.selectedKeysGrid1 = [this.myDashService.currDate.month-1]
    let param = {
      collectionName: "lsk-delivery-tbs",
      year: this.myDashService.currDate.year,
      user: this.user_akses
    }
    this.checkScreen();
    window.addEventListener('resize', () => this.checkScreen());

    this.RefreshSummaryByMonthYear();
    this.refreshSubscription = interval(300000).subscribe(() => {
      //console.log('Refreshing data...');
      this.myDashService.currDate = new CurrDateClass(new Date());
      this.RefreshSummaryByMonthYear();
    });

    this.myTabSelection.push({
      isSelected: true,
      title: "MONTHLY TBS",
      index: 0
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      //console.log('currDate berubah');
      this.RefreshSummaryByMonthYear();

    }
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

  private refreshAvgTbsPihak3() {
    const param = {
      collectionName: "lsk-prod-phk-3",
      year: this.myDashService.currDate.year,
      user: this.user_akses
    }
    this.myDashService.RefreshAvgTbsPihakKeTiga(param).subscribe({
      next: (response: any) => {
        console.log('Avg TBS Pihak III', response);
        if(response.length > 0) {
          this.avgTbsPhkTiga = response.slice();
          this.toolTipAvgTbsPhkTiga = this.avgTbsPhkTiga.map((item: any) =>  item.size + " - " + formatStringRoundedWithCommas(item.avg_brt_nto_day, 0));
        }else {
          this.avgTbsPhkTiga = [];
          this.toolTipAvgTbsPhkTiga = [];
        }
      },
      error: error => {
        console.error('Error fetching Avg TBS Pihak III:', error);
      },
      complete: () => {
        //console.log('complete refresh avg tbs pihak ke tiga');
      }
    })
  }



  private RefreshSummaryByMonthYear() {
    //console.log(" Haloooooooooooooooooooooooooooooo")
    /**
     * Refresh Summary Divisi & Pihak Ke Tiga by Month Year
     */
    this.isLoadingGrid1 = true;
    let param: any = {
      collectionName: "lsk-delivery-tbs",
      year: this.myDashService.currDate.year,
      user: this.user_akses,
    }
    //console.log(" param", param)
    this.myDashService.RefreshDataSummaryDivisiByMonthYear(param).subscribe({
      next: (response: any) => {
        //console.log('Refresh Summary Divisi & Pihak Ke Tiga by Month Year ###############', response);
        this.monthlySummaryTbsByYear = response.slice();
      },
      error: error => {

      },
      complete: () => {
        //console.log('complete refresh summary divisi & pihak ke tiga by month year');
        //Get {Pihak Ke III
        param.collectionName = "lsk-prod-phk-3";
        this.myDashService.RefreshDataSummaryPihakKeTigaByMonthYear(param).subscribe({
          next: (response: any) => {
            //console.log('Summary Pihak Ke III', response);
            this.monthlySummaryTbsPhkTigaByYear = response.slice();
            this.cekMonthly();
            this.isLoadingGrid1 = false;
          },
          error: error => {
            this.isLoadingGrid1 = false;
          },
          complete: () => {
            this.refreshAvgTbsPihak3();
            //console.log('complete refresh summary pihak ke tiga by month year');
          }
        })
      }
    })
  }

  private cekMonthly() {

    if(this.monthlySummaryTbsByYear.length === new Date().getMonth() + 1) {
      //console.log('sudah sama');
      this.createSummaryByMonthYear();
    } else {
      //console.log('tidak sama', this.monthlySummaryTbsByYear.length, new Date().getMonth() + 1);
      this.createSummaryByMonthYear();
    }
    return false;
  }

  private createSummaryByMonthYear() {
    this.dataSummary = [];
    const _size = this.monthlySummaryTbsByYear.length;

    for(let i=0;i <= 11;i++) {
      //console.log('i', i, ' ', _size);
      this.dataSummary.push(new SummaryTbsByMonthYearClass(i+1));
      try {
        if(this.monthlySummaryTbsByYear[i]) {
          this.dataSummary[i] = this.monthlySummaryTbsByYear[i];
          this.dataSummary[i].items.phk3 = this.monthlySummaryTbsPhkTigaByYear[i].items.phk3;
        }
      }catch (e) {
        console.log('e', e);
      }
    }

    this.totalSummary = new SummaryTbsByYearClass(this.dataSummary);
    //console.log('dataSummary', this.dataSummary, 'Summary', this.totalSummary);
  }

  SelectedKeysGrid1Change(event: any) {
    console.log('selectedKeysGrid1Change', event, this.selectedKeysGrid1);
    let eventGrid = {
      options: "monthly-tbs-by-year",
      selectedKeys: this.selectedKeysGrid1,
      dataSelected: this.dataSummary[this.selectedKeysGrid1[0]]
    }
    this.onChange.emit(eventGrid);
  }


  /**
   * Buka Modal Overlay
   */
  OpenModalOverlay(type: 'print' | 'excel'): void {
    this.showModalOverlay = true;
    this.showOptions = type;
  }

  /**
   * Tutup Modal Overlay
   */
  CloseModalOverlay(): void {
    this.showModalOverlay = false;
  }
  public icon = {
    print: printIcon, excel: fileExcelIcon,
  };
  protected readonly FULL_MONTH_STR = FULL_MONTH_STR;
  showModalOverlay: boolean = false;
}
