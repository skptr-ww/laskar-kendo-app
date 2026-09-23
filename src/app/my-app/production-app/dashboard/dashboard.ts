import {Component} from '@angular/core';
import {ProductionService} from '../production.service';
import {MyAppService} from '../../../my-app.service';
import {HttpClient} from '@angular/common/http';
import {ListDailyPanenByMonthYearClass} from '../production-app.class';
import {DeliveryTbsReportClass, MonthlyDeliveryClass} from '../delivery-tbs/delivery-tbs.class';
import {Observable} from 'rxjs';
import {chevronLeftIcon, chevronRightIcon} from '@progress/kendo-svg-icons';
import {CurrDateClass} from '../../../my-app.class';
import {
  DailyTbsPhkTigaClass,
  MonthlyTbsPhkTigaClass,
} from '../../tbs-phk-tiga/lsk-phk-tiga.class';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  loadingGridGmsGrid1: boolean = true;
  monthlyDelivery: MonthlyDeliverTbsClass = new MonthlyDeliverTbsClass();
  dailyPanenByMonthYear: DailyPanenByMonthYearClass;
  dailyPihakTiga: DailyTbsPhkTigaClass;
  monthlyPihakTiga: MonthlyTbsPhkTigaClass;
  dailyDeliveryTbs: deliveryTBSClass;
  setUpIdDailyDelivery: setUpDeliveryTbsIdClass;
  myTabSelectiongms: myTabSelectionClass[] = [];
  myTabSelectiongmd: myTabSelectionClass[] = [];
  myTabSelectiongmt: myTabSelectionClass[] = [];
  myTabSelectiongpt: myTabSelectionClass[] = [];
  chevLeft = chevronLeftIcon;
  chevRight = chevronRightIcon;
  isLoadingGrid1: boolean = false;
  isLoadingGrid2: boolean = false;
  isLoadingGrid3: boolean = false;
  isLoadingGrid4: boolean = false;

  constructor(
    private myAppService: MyAppService,
    public myProdService: ProductionService,
    private http: HttpClient,
  ) {
    setTimeout(() => {
      myAppService.isLoading = false;
    }, 500)
    this.myTabSelectiongms = [
      {index: 0, isSelected: true, title: 'Monthly Delivery'},
      {index: 1, isSelected: false, title: 'Daily Delivery'},
      {index: 2, isSelected: false, title: 'Daily Panen Kebun'}
    ];
    this.myTabSelectiongmd = [
      {index: 0, isSelected: true, title: 'Monthly Delivery'},
      {index: 1, isSelected: false, title: 'Daily Delivery'},
      {index: 2, isSelected: false, title: 'Daily Panen Kebun'}
    ];
    this.myTabSelectiongmt = [
      {index: 0, isSelected: true, title: 'Monthly Delivery'},
      {index: 1, isSelected: false, title: 'Daily Delivery'},
      {index: 2, isSelected: false, title: 'Daily Panen Kebun'}
    ];
    this.myTabSelectiongpt = [
      {index: 0, isSelected: true, title: 'Monthly Delivery'},
      {index: 1, isSelected: false, title: 'Daily Delivery'},
      {index: 2, isSelected: false, title: 'Items Daily Delivery'}
    ]
    this.dailyPanenByMonthYear = new DailyPanenByMonthYearClass();
    this.dailyDeliveryTbs = new deliveryTBSClass();
    this.setUpIdDailyDelivery = new setUpDeliveryTbsIdClass(this.myProdService.currDate.strMonthYear || '');
    this.dailyPihakTiga = new DailyTbsPhkTigaClass();
    this.monthlyPihakTiga = new MonthlyTbsPhkTigaClass();
    this.refreshAllMonthlyDelivery();
    this.refreshAllDailyDelivery()
    this.refreshAllDailyPanenByMonthYear();
  }

  public get isNextDisabled(): boolean {
    const now = new Date();
    return (
      this.myProdService.currDate.month === now.getMonth() + 1 &&
      this.myProdService.currDate.year === now.getFullYear()
    );
  }


  private refreshAllMonthlyDelivery() {
    this.isLoadingGrid1 = true;
    let param = {
      collectionName: 'lsk-delivery-tbs',
      // query: {
      //   $and: [
      //     {year_panen: this.myProdService.currDate.year},
      //     {divisi: 'gms'}
      //   ]
      // }
      query: {
        year: this.myProdService.currDate.year,
        divisi: 'gms'
      }
    }
    //gms
    this.refreshMonthlyDelivery(param).subscribe({
      next: (value: any) => {
        //console.log('value MonthlyDailyDelivery gms', value);
        if (value.length === 0) {
          this.monthlyDelivery.gms = new MonthlyDeliveryClass();
        } else {
          this.monthlyDelivery.gms = value[0];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {}
    })
    //gmd
    // param.query = {
    //   $and: [
    //     {year_panen: this.myProdService.currDate.year},
    //     {divisi: 'gmd'}
    //   ]
    // };
    param.query.divisi = 'gmd';
    this.refreshMonthlyDelivery(param).subscribe({
      next: (value: any) => {
        // console.log('value DailyDelivery gmd', value);
        if (value.length === 0) {
          this.monthlyDelivery.gmd = new MonthlyDeliveryClass();
        } else {
          this.monthlyDelivery.gmd = value[0];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {}
    })
    //gmt
    // param.query = {
    //   $and: [
    //     {year_panen: this.myProdService.currDate.year},
    //     {divisi: 'gmt'}
    //   ]
    // };
    param.query.divisi = 'gmt';
    this.refreshMonthlyDelivery(param).subscribe({
      next: (value: any) => {
        // console.log('value DailyDelivery gmt', value);
        if (value.length === 0) {
          this.monthlyDelivery.gmt = new MonthlyDeliveryClass();
        } else {
          this.monthlyDelivery.gmt = value[0];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.isLoadingGrid1 = false;
      }
    })
    // phk-III
    this.isLoadingGrid4 = true;
    this.refreshMonthlyDeliveryPhkTiga({
      collectionName: 'lsk-prod-phk-3',
      _year: this.myProdService.currDate.year,
    }).subscribe({
      next:(value: any) => {
        //console.log('value MonthlyDeliveryphk-tiga', value);
        if (value.length === 0) {
          this.monthlyPihakTiga = new MonthlyTbsPhkTigaClass();
        } else {
          this.monthlyPihakTiga = value[0];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.isLoadingGrid4 = false;
      }
    })

  }

  private refreshMonthlyDelivery(param: any): Observable<any> {
    return this.http.post('/myDashboard/get-delivery-tbs', param, {})
  }

  private refreshDailyDeliveryPhkTiga(param: any): Observable<any> {
    return this.http.post('/myCrude/get-daily-phk-tiga-by-month', param, {})
  }

  private refreshMonthlyDeliveryPhkTiga(param: any): Observable<any> {
    return this.http.post('/myCrude/get-monthly-phk-tiga-by-year', param, {})
  }

  private refreshAllDailyDelivery() {
    this.isLoadingGrid2 = true;
    this.setUpIdDailyDelivery = new setUpDeliveryTbsIdClass(this.myProdService.currDate.strMonthYear || '')
    // gms
    //console.log('setUpIdDailyDelivery', this.setUpIdDailyDelivery);
    // this.refreshDailyDelivery(this.setUpIdDailyDelivery.gmsId).subscribe({
    this.refreshDailyDelivery("gms").subscribe({
      next: (value: any) => {
        //console.log('value DailyDelivery gms', value);
        if (value.length === 0) {
          this.dailyDeliveryTbs.gms = new DeliveryTbsReportClass();
        } else {
          this.dailyDeliveryTbs.gms = value[0];
        }
      }
    })
    // gmd
    // this.refreshDailyDelivery(this.setUpIdDailyDelivery.gmdId).subscribe({
    this.refreshDailyDelivery("gmd").subscribe({
      next: (value: any) => {
        // console.log('value DailyDelivery gmd', value);
        if (value.length === 0) {
          this.dailyDeliveryTbs.gmd = new DeliveryTbsReportClass();
        } else {
          this.dailyDeliveryTbs.gmd = value[0];
        }
      }
    })
    //gmt
    // this.refreshDailyDelivery(this.setUpIdDailyDelivery.gmtId).subscribe({
    this.refreshDailyDelivery("gmt").subscribe({
      next: (value: any) => {
        // console.log('value DailyDeliverygmt', value);
        if (value.length === 0) {
          this.dailyDeliveryTbs.gmt = new DeliveryTbsReportClass();
        } else {
          this.dailyDeliveryTbs.gmt = value[0];

        }
      },
      complete: () => {
        this.isLoadingGrid2 = false;
      }
    });
    //phk-tiga
    this.isLoadingGrid4 = true;
    this.refreshDailyDeliveryPhkTiga(
      {
        collectionName: 'lsk-prod-phk-3',
        _month: this.myProdService.currDate.month,
        _year: this.myProdService.currDate.year,
      }
    ).subscribe({
      next: (value: any) => {
        //console.log('value DailyDeliveryphk-tiga', value);
        if (value.length === 0) {
          this.dailyPihakTiga = new DailyTbsPhkTigaClass();
        } else {
          this.dailyPihakTiga = value[0];
        }
      }, error: error => {
        console.log(error);
      }, complete: () => {
        this.isLoadingGrid4 = false;
      }
    })

  }

  private refreshDailyDelivery(_id: string): Observable<any> {
    let result: DeliveryTbsReportClass = new DeliveryTbsReportClass();
    // let param = {
    //   collectionName: 'lsk-delivery-tbs',
    //   filter: {
    //     id: _id
    //   }
    // }
    let param = {
      collectionName: 'lsk-delivery-tbs',
      filter: {
        year: this.myProdService.currDate.year,
        month: this.myProdService.currDate.month,
        divisi: _id
      }

    }
    return this.http.post('/myDashboard/get-daily-delivery-tbs-1', param, {})
  }

  private refreshAllDailyPanenByMonthYear() {
    this.isLoadingGrid3 = true;
    let param = {
      collectionName: "lsk-daily-panen",
      id: "LSK-01GMEgms",
      filter: {
        $and: [
          {year: this.myProdService.currDate.year},
          {month: this.myProdService.currDate.month},
        ]
      }
    }
    // console.log('param list-daily-panen-by-month-year', param);
    // gms
    this.refreshDailyPanenByMonthYear(param).subscribe({
      next: (value: any) => {
        if (value.length === 0) {
          this.dailyPanenByMonthYear.gms = new ListDailyPanenByMonthYearClass();
        } else {
          this.dailyPanenByMonthYear.gms = value[0];
        }
        // console.log('value DailyPanenByMonthYear gms', value[0]);
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.loadingGridGmsGrid1 = false;
      }
    });
    // gmd
    param.id = "LSK-01GMEgmd";
    this.refreshDailyPanenByMonthYear(param).subscribe({
      next: (value: any) => {
        // console.log('value DailyPanenByMonthYear gmd', value[0]);
        if (value.length === 0) {
          this.dailyPanenByMonthYear.gmd = new ListDailyPanenByMonthYearClass();
        } else {
          this.dailyPanenByMonthYear.gmd = value[0];
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.loadingGridGmsGrid1 = false;
      }
    });
    // gmt
    param.id = "LSK-01GMEgmt";
    this.refreshDailyPanenByMonthYear(param).subscribe({
      next: (value: any) => {
        if (value.length === 0) {
          this.dailyPanenByMonthYear.gmt = new ListDailyPanenByMonthYearClass();
        } else {
          this.dailyPanenByMonthYear.gmt = value[0];
        }
        //console.log('value DailyPanenByMonthYear gmt', value[0]);
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.loadingGridGmsGrid1 = false;
        this.isLoadingGrid3 = false;
      }
    });
  }

  PrevDate() {
    //console.log('prevDate .....')
    const current = this.myProdService.currDate;
    const prevMonthDate = new Date(current.year || new Date().getFullYear(), (current.month ?? 3) - 2, 1); // month is 0-based, so -2 for previous
    // this.myProdService.currDate = new CurrDateClass(prevMonthDate);
    const now = new Date();
    if (
      prevMonthDate.getFullYear() === now.getFullYear() &&
      prevMonthDate.getMonth() === now.getMonth()
    ) {
      this.myProdService.currDate = new CurrDateClass(now);
    } else {
      this.myProdService.currDate = new CurrDateClass(new Date(prevMonthDate.getFullYear(), prevMonthDate.getMonth(), 1));
    }

    this.refreshAllMonthlyDelivery();
    this.refreshAllDailyDelivery()
    this.refreshAllDailyPanenByMonthYear();
  }

  NextDate() {
    const current = this.myProdService.currDate;
    // Calculate next month
    const nextMonthDate = new Date(current.year ?? new Date().getFullYear(), current.month ?? 0, 1);

    const now = new Date();
    if (
      nextMonthDate.getFullYear() === now.getFullYear() &&
      nextMonthDate.getMonth() === now.getMonth()
    ) {
      // If next month is the real month, use today's date
      this.myProdService.currDate = new CurrDateClass(now);
    } else {
      // Else use first day of the month
      this.myProdService.currDate = new CurrDateClass(new Date(nextMonthDate.getFullYear(), nextMonthDate.getMonth(), 1));
    }

    this.refreshAllMonthlyDelivery();
    this.refreshAllDailyDelivery()
    this.refreshAllDailyPanenByMonthYear();
  }

  private refreshDailyPanenByMonthYear(param: any): Observable<any> {
    // console.log('param list-daily-panen-by-month-year', param);
    this.loadingGridGmsGrid1 = true;
    return this.http.post('/myCrude/get-list-daily-panen-by-month-year', param, {})
  }

  TabSelected(event: any, options: string) {
    //console.log('tabSelected', event.index, options);
    for (let i = 0; i <= 2; i++) {
      if (i === event.index) {
        this.myTabSelectiongms[i].isSelected = true;
        this.myTabSelectiongmd[i].isSelected = true;
        this.myTabSelectiongmt[i].isSelected = true;
        this.myTabSelectiongpt[i].isSelected = true;
      } else {
        this.myTabSelectiongms[i].isSelected = false;
        this.myTabSelectiongmd[i].isSelected = false;
        this.myTabSelectiongmt[i].isSelected = false;
        this.myTabSelectiongpt[i].isSelected = false;

      }
    }
  }
}

class setUpDeliveryTbsIdClass {
  gmsId: string;
  gmdId: string;
  gmtId: string;

  constructor(day_month: string) {
    this.gmsId = "LSK-01GMEgms" + day_month;
    this.gmdId = "LSK-01GMEgmd" + day_month;
    this.gmtId = "LSK-01GMEgmt" + day_month;
  }
}

class DailyPanenByMonthYearClass {
  gms: ListDailyPanenByMonthYearClass;
  gmd: ListDailyPanenByMonthYearClass;
  gmt: ListDailyPanenByMonthYearClass;

  constructor() {
    this.gms = new ListDailyPanenByMonthYearClass();
    this.gmd = new ListDailyPanenByMonthYearClass();
    this.gmt = new ListDailyPanenByMonthYearClass();
  }
}

class deliveryTBSClass {
  gms: DeliveryTbsReportClass;
  gmd: DeliveryTbsReportClass;
  gmt: DeliveryTbsReportClass;

  constructor() {
    this.gms = new DeliveryTbsReportClass();
    this.gmd = new DeliveryTbsReportClass();
    this.gmt = new DeliveryTbsReportClass();
  }
}

class tabSelectionClass {
  one: boolean;
  two: boolean;
  three: boolean;

  constructor() {
    this.one = true;
    this.two = false;
    this.three = false;
  }
}

class myTabSelectionClass {
  index: number;
  isSelected: boolean;
  title: string;

  constructor() {
    this.index = 0;
    this.isSelected = false;
    this.title = '';
  }
}

class MonthlyDeliverTbsClass {
  gms: MonthlyDeliveryClass;
  gmd: MonthlyDeliveryClass;
  gmt: MonthlyDeliveryClass;
  phkTiga: MonthlyDeliveryClass;
  constructor() {
    this.gms = new MonthlyDeliveryClass();
    this.gmd = new MonthlyDeliveryClass();
    this.gmt = new MonthlyDeliveryClass();
    this.phkTiga = new MonthlyDeliveryClass();
  }
}


