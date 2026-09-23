import {Component} from '@angular/core';
import {DailyPanenClass, ListDailyPanenByMonthYearClass} from '../production-app.class';
import {
  arrowRotateCwIcon,
  chevronLeftIcon,
  chevronRightIcon,
  cleanOutlineIcon,
  fileAddIcon,
  minusIcon,
  pencilIcon,
  plusIcon,
  saveIcon
} from '@progress/kendo-svg-icons';
import {MyAppService} from '../../../my-app.service';
import {ProductionService} from '../production.service';
import {HttpClient} from '@angular/common/http';
import {CompanySelectedClass, CurrDateClass} from '../../../my-app.class';
import {OptionsGridClass, SummaryDailyPanenSummaryTbsClass} from './daily-panen-tbs.class';

@Component({
  selector: 'app-daily-panen-tbs',
  standalone: false,
  templateUrl: './daily-panen-tbs.html',
  styleUrl: './daily-panen-tbs.css',
  // providers: [ProductionService]
})
export class DailyPanenTbs {
  public listDailyPanen: ListDailyPanenByMonthYearClass;
  public dataDailyPanenSummary: SummaryDailyPanenSummaryTbsClass;
  public dailyPanen: DailyPanenClass;
  public isLoadingGrid1: boolean;
  public isLoadingGrid2: boolean;
  public isLoadingGrid3: boolean;
  public selectedMonthlyKeys: number[] = [];
  public selectedTable2Keys: number[] = [];
  public heightGrid1: number = 160;
  public heightGrid2: number = 160;
  public heightGrid3: number = 160;
  public optionsSelectedGrid1: OptionsGridClass;
  public selectedDateListDailyPanen: CurrDateClass;
  public isUpdateSummary: boolean = false;
  public icon = {
    plus: plusIcon, minus: minusIcon, fileAdd: fileAddIcon,
    pencil: pencilIcon, save: saveIcon, clean: cleanOutlineIcon,
    prev: chevronLeftIcon, next: chevronRightIcon, refresh: arrowRotateCwIcon
  };

  constructor(
    public myAppService: MyAppService,
    public myProdService: ProductionService,
    private http: HttpClient
  ) {
    myAppService.isLoading = false;
    this.selectedDateListDailyPanen = new CurrDateClass(new Date());
    this.optionsSelectedGrid1 = new OptionsGridClass();
    this.listDailyPanen = new ListDailyPanenByMonthYearClass();
    this.dataDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
    this.dailyPanen = new DailyPanenClass();
    this.isLoadingGrid1 = false;
    this.isLoadingGrid2 = false;
    this.isLoadingGrid3 = false;
    this.myProdService.defCompany = new CompanySelectedClass();
    this.myProdService.currDate = new CurrDateClass(new Date());

    this.refreshListDailyPanen();

  }

  private refreshListDailyPanen() {
    this.isLoadingGrid1 = true;
    const param = {
      collectionName: "lsk-daily-panen",
      id: this.myProdService.defCompany.id,
      filter: {
        $and: [
          {year: this.myProdService.currDate.year},
          {month: this.myProdService.currDate.month},
        ]
      }
    }
    this.http.post('/myCrude/get-list-daily-panen-by-month-year', param, {}).subscribe({
      next: (data: any) => {
        console.log('data', data);
        let heightGrid1 = 150;
        if (data.length === 0) {
          this.listDailyPanen = new ListDailyPanenByMonthYearClass();
          this.selectedMonthlyKeys = []
          heightGrid1 = this.hitungTinggiGrid1(2);
        } else {
          this.listDailyPanen = data[0];
          let index = this.getIndexTglPanenDailyPanen(this.myProdService.currDate.date);
          heightGrid1 = this.hitungTinggiGrid1(this.listDailyPanen.items.length);
          if (index === -1) {
            this.selectedMonthlyKeys = [];
            this.dailyPanen = new DailyPanenClass();
          } else {
            this.selectedMonthlyKeys = [this.getIndexTglPanenDailyPanen(this.myProdService.currDate.date)];
            heightGrid1 = this.hitungTinggiGrid1(this.listDailyPanen.items.length);
          }
        }
        this.heightGrid1 = heightGrid1
        this.isLoadingGrid1 = false;
        this.getDailyPanenTbs();
      },
      error: (error) => {
        console.log('error', error);
      },
      complete: () => {
        // console.log('complete');

      }
    })
  }

  private getDailyPanenTbs(): void {
    this.isLoadingGrid2 = true;
    this.selectedDateListDailyPanen = new CurrDateClass(new Date());
    if (this.selectedMonthlyKeys.length !== 0) {
      let tgl_pn = this.listDailyPanen.items[this.selectedMonthlyKeys[0]].tgl_pn;
      this.myProdService.currDate = new CurrDateClass(new Date(tgl_pn));
    }
    let param = {
      collectionName: this.myAppService.databases.daily_panen,
      filter: {
        id: this.myProdService.defCompany.id,
        tgl_str: this.myProdService.currDate.strDate,
      }
    }
    this.myProdService.GetDailyPanenById(param).subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          // console.log('dataDailyPanen ok', data);
          this.dailyPanen = data[0];
          this.heightGrid2 = this.hitungTinggiGrid2(data[0].items.length);
          // get summary daily panen tbs
          this.getSummaryDailyPanenTbs();
        } else {
          // console.log('dataDailyPanen empty', data);
          this.dailyPanen = new DailyPanenClass();
          this.heightGrid2 = this.hitungTinggiGrid2(2);
          this.heightGrid3 = this.hitungTinggiGrid2(2);
          this.dataDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
        }
      },
      error: (error) => {
        console.log('error', error);
      },
      complete: () => {
        // console.log('complete');
        this.isLoadingGrid2 = false;
        // this.getSummaryDailyPanenTbs();

      }
    })
  }

  private getSummaryDailyPanenTbs(): void {
    let param = {
      collectionName: 'lsk-daily-panen-summary',
      filter: {
        id: this.myProdService.defCompany.id,
        tgl_str: this.myProdService.currDate.strDate,
      }
    }
    this.isLoadingGrid3 = true;
    this.myProdService.GetSummaryDailyPanenSummary(param).subscribe({
      next: (data: any) => {
        // console.log('dataSummaryDailyPanenSummary', data);
        if (data.length > 0) {
          this.dataDailyPanenSummary = data[0];
          this.isUpdateSummary = true;
          this.heightGrid3 = this.hitungTinggiGrid2(data[0].items.length);
        } else {
          // console.log('dataSummaryDailyPanen empty', data);
          this.dataDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
          this.isUpdateSummary = false;
          this.heightGrid3 = this.hitungTinggiGrid2(2);
        }
      },
      error: (error) => {
        console.log('error', error);
      },
      complete: () => {
        /**
         * Jika data lsk-summary daily panen kosong, maka ambil data  summary dari lsk-daily-panen
         * dari data daily panen dan simpan ke collection lsk-daily-panen-summary dengan menekan toombol save,
         * sebaliknya tombol menjadi update
         */
        if (!this.isUpdateSummary) {
          param.collectionName = 'lsk-daily-panen';
          this.myProdService.GetSummaryDailyPanen(param).subscribe({
            next: (summaryDataDailyPanen: any) => {
              // console.log('summaryDataDailyPanen ===========', summaryDataDailyPanen);
              this.dataDailyPanenSummary = summaryDataDailyPanen[0];
              this.heightGrid3 = this.hitungTinggiGrid2(summaryDataDailyPanen[0].items.length);
            }
          })
        }
        this.isLoadingGrid3 = false;
      }
    })


  }

  public InputValueChange(event: any, options: 'prev' | 'next' | 'monthly' | 'refresh-daily-panen') {
    console.log('event', event);
    switch (options) {
      case 'prev':
        let prevDate = new Date(this.myProdService.currDate.year, this.myProdService.currDate.month - 2, 1);
        this.myProdService.currDate = new CurrDateClass(prevDate);
        this.myProdService.frmDailyPanen.get('tgl_pn')?.setValue(prevDate);
        // console.log('prevDate', prevDate);
        this.refreshListDailyPanen();
        break;
        case 'next':
          let nextDate = new Date(this.myProdService.currDate.year, this.myProdService.currDate.month, 1);
          this.myProdService.currDate = new CurrDateClass(nextDate);
          if(this.myProdService.currDate.isToday) {
            // console.log('today -----------------------------');
            nextDate = new Date();
            this.myProdService.currDate = new CurrDateClass(nextDate);
          }
          this.myProdService.frmDailyPanen.get('tgl_pn')?.setValue(nextDate);
          this.refreshListDailyPanen();
          break;
          case 'refresh-daily-panen':
            this.refreshListDailyPanen();
            break
    }
    console.log('myProdService.currDate', this.myProdService.currDate);

  }

  public ValueChange(event: any) {
    // console.log('event', event);
    switch (event.id) {
      case 'grid-list-daily-panen':
        // Handle grid selection
        // console.log('event grid-list-daily-panen', event);
        this.selectedMonthlyKeys = event.rowKeys
        this.myProdService.currDate = new CurrDateClass(new Date(event.dataSelected.tgl_pn));
        this.myProdService.frmDailyPanen.get('tgl_pn')?.setValue(new Date(event.dataSelected.tgl_pn));
        this.getDailyPanenTbs();
        // this.refreshListDailyPanen();
        break;
      case 'daily-panen-form-tgl_pn':
        let index = this.getIndexTglPanenDailyPanen(new Date(event.tgl_pn));
        this.selectedMonthlyKeys = [index];
        // console.log('event daily-panen-form-tgl_pn', event, 'index', index);
        // this.GetdailyPanenTbs();
        if (index !== -1) {
          this.selectedMonthlyKeys = [index];
          this.dailyPanen = new DailyPanenClass();
          this.myProdService.currDate = new CurrDateClass(new Date(event.tgl_pn));
          this.refreshListDailyPanen();
        } else {
          // console.log('index not found ==============');
          this.selectedMonthlyKeys = [];
          this.dailyPanen = new DailyPanenClass();
          this.dataDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
          this.heightGrid2 = this.hitungTinggiGrid2(2);
          this.heightGrid3 = this.hitungTinggiGrid2(2);
        }
        break;
        case 'edit-delete-update-daily-panen':
          // console.log('event edit-delete-update-daily-panen', event);
          this.refreshListDailyPanen();
          this.refreshDailyPanenSummary(event);
          break;
      case 'form-daily-panen':
        console.log('event form-daily-pane', event);
        this.refreshListDailyPanen();
        // this.refreshDailyPanenSummary(event);
        break;
          case 'grid-daily-panen-summary':
            break;

    }
    // console.log('selected Grid 1 Index', this.selectedMonthlyKeys);
  }

  private refreshDailyPanenSummary(event: any): void {
    console.log('event dari grid-summary-daily-panen', event);
    let _summaryDailyPanen = new SummaryDailyPanenSummaryTbsClass();
    let _summaryDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
    if(this.dataDailyPanenSummary.items.length > 0) {
      let param = {
        collectionName: 'lsk-daily-panen',
        filter: {
          id: this.myProdService.defCompany.id,
          tgl_str: this.myProdService.currDate.strDate,
        }
      }
      this.myProdService.GetSummaryDailyPanen(param).subscribe(
        (summaryData: any) => {
          _summaryDailyPanen = summaryData[0];
          console.log('_summaryDailyPanen dari lsk-daily-panen', _summaryDailyPanen);
          param.collectionName = 'lsk-daily-panen-summary';

          this.myProdService.GetSummaryDailyPanenSummary(param).subscribe(
            (summaryDataSummary: any) => {
              _summaryDailyPanenSummary = summaryDataSummary[0];
              console.log('_summaryDailyPanenSummary dari lsk-daily-panen-summary', _summaryDailyPanenSummary);
            }
          )
        }
      )
    }


    switch (event.status) {
      case 'new Data':
        /**
         * cek terlebih dahulu apakah grid-list-daily-panen datanya lebih dari 1
         * bila ia bandingkan summary-daily-panen dengan summary-daily-panen-summary sama lanjutkan bila tidak
         * cari perbedaan
         */


        break;
        case 'update Data':
          /**
           * update bila ada perubahan, terlebih dahulu bandingkan
           */
          break;
          case 'delete Data':
            console.log('event delete data', this.isUpdateSummary);
            break;
    }
  }

  private getIndexTglPanenDailyPanen(tgl_pn: Date): number {
    // let _tgl_pn = tgl_pn.getDate();
    let getDay = tgl_pn.getDate();
    // console.log('tgl_pn', getDay, this.listDailyPanen.items.findIndex(item => item.day === getDay));

    return this.listDailyPanen.items.findIndex(item => item.day === getDay)
  }


  private hitungTinggiGrid1(_rowCount: number): number {
    const rowCount = _rowCount
    let value = 0;
    const tinggiScreen = Math.round(window.innerHeight * 0.8);
    const slope = (530 - 310) / (12 - 6); // (220 / 6) = 36.67
    const intercept = 530 - (12 * slope); // 530 - 440 = 90
    value = Math.round(rowCount * slope + intercept);
    if (value + 200 > tinggiScreen) {
      value = tinggiScreen + 58;
    }
    if (rowCount <= 2) {
      value = (300 * rowCount) / 2;
    }
    return value
  }

  private hitungTinggiGrid2(jmlRecord: number): number {
    const jumlahRecord = jmlRecord;
    const tinggiScreen = Math.round(window.innerHeight * 0.8);
    const tinggiBaris = 43;
    const tinggiHeader = 84;
    const tinggiMin = 170;
    const tinggiMax = 600;

    // Rumus utama
    let gridHeight = tinggiHeader + jumlahRecord * tinggiBaris

    // Minimal 170 bila record 2 atau kurang
    if (jumlahRecord <= 2) return tinggiMin;
    const maxTinggi = tinggiScreen - 275;
    // console.log('tinggiScreen2', maxTinggi);
    // Maksimal 600
    return Math.min(gridHeight, maxTinggi);
  }
}
