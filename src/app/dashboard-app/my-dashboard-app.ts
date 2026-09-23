import {Component, HostListener, OnDestroy, OnInit, OnChanges, SimpleChanges} from '@angular/core';
import {MyAppService} from '../my-app.service';
import {CurrDateClass, MyTabSelectionClass} from '../my-app.class';
import {HttpClient} from '@angular/common/http';
import {interval, Observable, Subscription} from 'rxjs';
import {
  DataRealisasiIntiClass,
  RealisasiTbsByMonthYear,
  SummaryTbsByMonthYearClass, SummaryTbsByYearClass,
  SummaryTbsClass,
  thisDateClass
} from './my-dashboard.class';
import {Router} from '@angular/router';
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
import {DashboardService} from './dashboard.service';
import {SHORT_MONTH_STR} from '../../assets/options';
import {SummaryPksOlahClass} from '../my-app/update-produksi-pks/update-produksi-pks.class';

@Component({
  selector: 'app-my-dashboard-app',
  standalone: false,
  templateUrl: './my-dashboard-app.html',
  styleUrls: ['my-dashboard-app.css', '../../app/my-app/my-grid-style.css', '../modal-overlay.css'],
})

export class MyDashboardApp implements OnInit, OnChanges, OnDestroy {
  tbsDelta = 4.2;
  dataInti: DataRealisasiIntiClass = new DataRealisasiIntiClass();
  summaryData: SummaryTbsClass = new SummaryTbsClass();
  public iconStyle: string = 'w-6 h-6 text-green-500 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
  currDate: CurrDateClass;
  myTabSelection: MyTabSelectionClass[] = [];
  showPrintMonthlyTbsByYear: boolean = false;

  // Properti untuk modal
  public showModalOverlay: boolean = false;
  public modalContent: any = null;
  public modalTitle: string = '';
  public avg_cpo: number = 0;
  public avg_pk: number = 0;

  routing: string[] = ['/home'];

  private refreshSubscription!: Subscription; // simpan subscription interval

  public summaryDivisiByMonthYear: SummaryTbsByMonthYearClass[] = new Array<SummaryTbsByMonthYearClass>();
  public icon = {
    plus: plusIcon, minus: minusIcon, fileAdd: fileAddIcon,
    pencil: pencilIcon, save: saveIcon, clean: cleanOutlineIcon,
    prev: chevronLeftIcon, next: chevronRightIcon, refresh: arrowRotateCwIcon,
    print: printIcon, excel: fileExcelIcon,
  };
  summaryDataPksOlah: SummaryPksOlahClass = new SummaryPksOlahClass();
  cpoProduksi: any = {
    today: 0,
    toDate: 0,
    note: " CPO rendemen " + new Date().toISOString().split('T')[0],
  }

  pkProduksi: any = {
    today: 0,
    toDate: 0,
    note: " PK rendemen " + new Date().toISOString().split('T')[0],
  }

  cpoStockDelivery: any = {
    today: 0,
    toDate: 0,
    note: " CPO Stock " + new Date().toISOString().split('T')[0],
  }

  pkStockDelivery: any = {
    today: 0,
    toDate: 0,
    note: " PK Stock " + new Date().toISOString().split('T')[0],
  }

  isProsesPksOlahOpen: boolean = false;

  xwidth: any = window.innerWidth;

  private touchStartX = 0;
  private touchEndX = 0;

  constructor(
    public myAppService: MyAppService,
    public myDashService: DashboardService,
    private http: HttpClient,
    private router: Router,
  ) {
    console.log('Lebar layar:', window.innerWidth);
    console.log('Tinggi layar:', window.innerHeight);

    myAppService.isLoading = true;
    myAppService.CekUser;
    this.currDate = new CurrDateClass(new Date());
  }

  ngOnInit(): void {
    this.isProsesPksOlahOpen = false;
    this.myTabSelection = [
      {index: 0, isSelected: true, title: 'Daily TBS'},
      {index: 1, isSelected: false, title: 'Divisi Satu'},
      {index: 2, isSelected: false, title: 'Divisi Dua'},
      {index: 3, isSelected: false, title: 'Divisi Tiga'},
      {index: 4, isSelected: false, title: 'Pihak Ke Tiga'},
    ];
    this.summaryData = new SummaryTbsClass();
    this.RefreshAllDataInti();
    this.refreshSubscription = interval(300000).subscribe(() => {
      //console.log('refreshing data already done every 5 minutes ======');
      this.RefreshAllDataInti();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      //console.log('currDate berubah');
      this.RefreshAllDataInti();
    }
  }


  ngOnDestroy(): void {
    // Jangan lupa unsubscribe
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  // Tambahkan method ini:
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipeGesture();
  }

  private handleSwipeGesture() {
    // Minimum distance swipe, misal 80px
    const minSwipeDistance = 80;
    if (this.touchEndX - this.touchStartX > minSwipeDistance) {
      // User swipe dari kiri ke kanan (kanan = previous)
      this.InputValueChange('prev');
    }

    // Jika mau swipe kiri jalankan next:
    if (this.touchStartX - this.touchEndX > minSwipeDistance) {
      this.InputValueChange('next');
    }
  }


  public InputValueChange(options: 'prev' | 'next' | 'today' | 'pks-proses', note?: string) {
    switch (options) {
      case 'prev':
        this.currDate.prevDate();
        this.currDate = new CurrDateClass(this.currDate.date)
        //console.log('currDate', this.currDate);
        break;
      case 'next':
        //console.log('currDate', this.myDashService.currDate);
        this.currDate.nextDate();
        this.currDate = new CurrDateClass(this.currDate.date)
        break;
      case 'today':
        this.currDate = new CurrDateClass(this.currDate.today.date);
        this.myTabSelection.forEach(tab => {
          tab.isSelected = false;
        })
        this.myTabSelection[0].isSelected = true;
        this.RefreshAllDataInti();
        // this.RefreshSummaryByMonthYear();
        break;
      case 'pks-proses':
        this.isProsesPksOlahOpen = !this.isProsesPksOlahOpen;
        break;
    }
    if (note === undefined) {
      this.RefreshAllDataInti();
    }
    // this.RefreshSummaryByMonthYear();
  }

  public OnClickDivisi(options: 'gms' | 'gmd' | 'gmt' | 'phk3') {
    this.myTabSelection.forEach(tab => {
      tab.isSelected = false;
    })
    switch (options) {
      case 'gms':
        // this.routing = ['/dashboard', 'gms'];
        this.myTabSelection[1].isSelected = true;
        break;
      case 'gmd':
        // this.routing = ['/dashboard', 'gmd'];
        this.myTabSelection[2].isSelected = true;
        break;
      case 'gmt':
        // this.routing = ['/dashboard', 'gmt'];
        this.myTabSelection[3].isSelected = true;
        break;
      case 'phk3':
        //console.log('phk3');
        // this.routing = ['/dashboard', 'phk3'];
        this.myTabSelection[4].isSelected = true;
        break;

    }

  }

  public OnChangeGridData(event: any) {
    //console.log('event', event);
    switch (event.options) {
      case "monthly-tbs-by-year":
        this.currDate.setMonthYear(event.dataSelected._id - 1, event.dataSelected.year);
        //console.log('currDate', this.currDate);
        this.currDate = new CurrDateClass(this.currDate.date);
        this.RefreshAllDataInti();
        break;

    }
  }


  private RefreshAllDataInti() {
    let _now = new Date();
    this.currDate.setTime(_now.getHours(), _now.getMinutes(), _now.getSeconds(), _now.getMilliseconds())
    this.summaryData = new SummaryTbsClass();
    let param = {
      collectionName: "lsk-delivery-tbs",
      filter: {
        year: this.currDate.year,
        month: this.currDate.month,
        day: this.currDate.day,
        divisi: "gms",
      },
      user: this.myAppService.myUsers.nick_name,

    }
    /**
     * Get Summary Data PKS Olah
     */
    let paramPksOlah = {
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.myAppService.myUsers.nick_name,
    }
    this.GetSummarydataPksOlah(paramPksOlah).subscribe({
      next: (value: any) => {
        //console.log('value of summary data pks olah', value);
        if (value.length > 0) {
          this.summaryDataPksOlah = value[0];
          const dateStr = this.summaryDataPksOlah.items[0].tgl_str;
          const date = new Date(dateStr);
          const parts = date.toDateString().split(' ');
          const formatted = `${date.getDate().toString().padStart(2, '0')} ${parts[1]} ${parts[3]}`;

          this.cpoProduksi = {
            today: this.summaryDataPksOlah.items[0].cpo_rend,
            toDate: this.summaryDataPksOlah.avg_cpo_rend_pr,
            note: " CPO rendemen " + formatted,
          };
          this.pkProduksi = {
            today: this.summaryDataPksOlah.items[0].pk_rend,
            toDate: this.summaryDataPksOlah.avg_pk_rend_pr,
            note: " PK rendemen " + formatted,
          }
          this.cpoStockDelivery = {
            today: this.summaryDataPksOlah.items[0].cpo_stok,
            toDate: this.summaryDataPksOlah.items[0].sales_cpo,
            note: " CPO Stock " + formatted,
          }

          this.pkStockDelivery = {
            today: this.summaryDataPksOlah.items[0].pk_stok,
            toDate: this.summaryDataPksOlah.items[0].sales_pk,
            note: " PK22 Stock " + formatted,
          }
        } else {
          this.summaryDataPksOlah = new SummaryPksOlahClass();
          this.cpoProduksi = {
            today: 0,
            toDate: 0,
            note: ""
          };
          this.pkProduksi = {
            today: 0,
            toDate: 0,
            note: "",
          }
          this.cpoStockDelivery = {
            today: 0,
            toDate: 0,
            note: ""
          };

          this.pkProduksi = {
            today: 0,
            toDate: 0,
            note: ""
          }
        }
      }, error: error => {
        console.log(error);
      }, complete: () => {
        console.log('complete summary data pks olah');
        //console.log('complete summary data pks olah');
      }
    })
    /**
     * divisi: 'gms'
     */
    this.dataInti = new DataRealisasiIntiClass();
    this.refreshDataRealisasi(param).subscribe({
      next: (value: any) => {
        if (value.length > 0) {
          this.dataInti.gms = value[0];
          if (!value[0].thisDate) {
            value[0].thisDate = new thisDateClass();
          }
        } else {
          this.dataInti.gms = new RealisasiTbsByMonthYear();
        }
        //console.log('value of refresh data realisasi', value);
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        //console.log('complete gms');
        /**
         * divisi: 'gmd'
         */
        param.filter.divisi = "gmd";
        this.refreshDataRealisasi(param).subscribe({
          next: (value: any) => {
            //console.log('value of refresh data realisasi', value);

            if (value.length > 0) {
              this.dataInti.gmd = value[0];
              if (!value[0].thisDate) {
                value[0].thisDate = new thisDateClass();
              }
            } else {
              this.dataInti.gmd = new RealisasiTbsByMonthYear();
            }
          },
          error: error => {
            console.log(error);
          },
          complete: () => {
            //console.log('complete gmd');
            /**
             * divisi: 'gmt'
             */
            param.filter.divisi = "gmt";
            this.refreshDataRealisasi(param).subscribe({
              next: (value: any) => {
                //console.log('value of refresh data realisasi', value);

                if (value.length > 0) {
                  this.dataInti.gmt = value[0];
                  if (!value[0].thisDate) {
                    value[0].thisDate = new thisDateClass();
                  }
                } else {
                  this.dataInti.gmt = new RealisasiTbsByMonthYear();
                }
              },
              error: error => {
                console.log(error);
              },
              complete: () => {
                //console.log('complete gmt')
                // Pihak ke Tiga
                param.collectionName = "lsk-prod-phk-3";
                this.refreshDataRealPhkTiga(param).subscribe({
                  next: (value: any) => {
                    //console.log('value of refresh data realisasi Pihak ke Tiga  ===============', value);
                    //console.log('==========param', param);
                    if (value.length > 0) {
                      this.dataInti.phk3 = value[0];
                      if (!value[0].thisDate) {
                        value[0].thisDate = new thisDateClass();
                      }
                    } else {
                      this.dataInti.phk3 = new RealisasiTbsByMonthYear();
                    }
                  },
                  error: error => {
                    console.log(error);
                  },
                  complete: () => {
                    //console.log('complete pihak tiga0p0')
                    this.summaryData = this.dataInti.GetSummary(this.dataInti);
                    setTimeout(() => {
                      this.myAppService.isLoading = false;
                    }, 800)
                    //console.log('dataInti ======', this.dataInti);
                    //console.log('summaryData ======', this.summaryData);
                  }
                })
              }
            })
          }
        })
      }
    })
  }


  /**
   * Buka Modal Overlay
   */
  OpenModalOverlay(title: string, content: 'print-monthly-tbs-by-year'): void {
    this.modalTitle = title;
    this.modalContent = content;
    this.showModalOverlay = true;

    switch (content) {
      case 'print-monthly-tbs-by-year':
        this.showPrintMonthlyTbsByYear = true;
        break;
    }
  }

  /**
   * Tutup Modal Overlay
   */
  CloseModalOverlay(): void {
    this.showModalOverlay = false;
    this.modalTitle = '';
    switch (this.modalContent) {
      case 'print-monthly-tbs-by-year':
        this.showPrintMonthlyTbsByYear = false;
        break;
    }
  }

  private refreshDataRealisasi(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-realisasi-tbs-by-month-year', param, {})
  }

  private refreshDataRealPhkTiga(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-realisasi-tbs-phk-tiga-by-month-year', param, {})
  }

  GetSummarydataPksOlah(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-pks-proses-by-day-month-year', param, {})
  }

  ClickButton() {
    this.refreshSubscription.unsubscribe();
    this.router.navigate(this.routing);
  }

  protected readonly SHORT_MONTH_STR = SHORT_MONTH_STR;
}
