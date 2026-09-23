import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NewCurahHujanService} from './new-curah-hujan.service';
import {HttpClient} from '@angular/common/http';
import {Legend} from '@progress/kendo-angular-charts';
import {tap} from 'rxjs';
import {MyAppService} from '../../my-app.service';

@Component({
  selector: 'app-new-curah-hujan-monthly-app',
  standalone: false,
  template: `
    <kendo-window
      [(top)]="windowTop" [(left)]="windowLeft"
      [width]="700"
      [height]="500"
      (close)="toggleWindow('close', true)">
      <kendo-window-titlebar>
        <div class="">
          <svg class="w-5 h-5 text-gray-800 dark:text-blue-500" aria-hidden="true"
               xmlns="http://www.w3.org/2000/svg"
               width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 15v4m6-6v6m6-4v4m6-6v6M3 11l6-5 6 5 5.5-5.5"/>
          </svg>
        </div>&nbsp;&nbsp;
        <div class="text-orange-500 font-grid-header sh-text">Monthly
          Chart {{ myNewCurahHujanService.currDate.year }}
        </div>

        <div class="ml-auto">
          <button kendoWindowMinimizeAction themeColor="success"></button>
          <button kendoWindowRestoreAction></button>
          <button kendoWindowCloseAction themeColor="error" (click)="toggleWindow('close', true)"></button>
        </div>
      </kendo-window-titlebar>
      <div class="text-center text-green-500 sh-text ft-header-monserrat-18">MONTHLY CURAH HUJAN</div>
      <div class="w-full text-center">
        <kendo-buttongroup [selection]="buttonYearSelections">
          @for (year of listYears; track year.tahun; let i = $index) {
            <button kendoButton [toggleable]="year.toggleable" [selected]="year.isSelected"
                    (click)="OnClickButtonSelectedNew(i, year)">{{ year.tahun }}
            </button>
          }
        </kendo-buttongroup>
      </div>
      <div class="mt-3" style="display: flex; flex-direction: column; height: 100%">
        <kendo-chart [style]="{height: '90%', width: '100%'}" [legend]="legend">
          <kendo-chart-value-axis>
            <kendo-chart-value-axis-item [labels]="{format: '{0:n0}'}" [visible]="true"></kendo-chart-value-axis-item>
          </kendo-chart-value-axis>
          <kendo-chart-category-axis>
            <kendo-chart-category-axis-item [categories]="dataChart.labelX"></kendo-chart-category-axis-item>
          </kendo-chart-category-axis>
          <kendo-chart-series>
            @for (item of dataChart.items; track item.data; let i = $index) {
              <kendo-chart-series-item [data]="item.data" [color]="dataChart.color[i]" [name]="item.year.toString()">
                <kendo-chart-series-item-tooltip [background]="dataChart.color[i]">
                  <ng-template let-value="value">
                    {{ item.year }}: {{ value | number: '1.0-0' }}&nbsp;
                  </ng-template>
                </kendo-chart-series-item-tooltip>
              </kendo-chart-series-item>
            }
          </kendo-chart-series>
        </kendo-chart>
      </div>

    </kendo-window>

  `,
  styles: `

  `,
})
export class NewCurahHujanMonthlyChart implements OnInit {
  @Output() close = new EventEmitter();
  @Input() database: string = "lsk-curah-hujan";

  dataChart: DataMonthlyChartClass;
  buttonYearSelections: 'single' | 'multiple' = 'multiple';
  windowTop = 320
  windowLeft = 950;
  listYears: ListYearsClass[] = [];
  legend: Legend = {
    position: 'bottom',
    visible: true,
    align: 'center',
  }

  constructor(
    public myNewCurahHujanService: NewCurahHujanService,
    private myAppService: MyAppService,
    private http: HttpClient
  ) {
    console.log('Chart Monthly', this.myNewCurahHujanService.currDate.year);
    this.dataChart = new DataMonthlyChartClass();
    let param = {
      collectionName: this.database,
      query: {
        tahun: this.myNewCurahHujanService.currDate.year,
        divisi: this.myAppService.defCompany.divisi
      }
    }
    this.RefreshCurahHujanChart(param).subscribe(value => {
      console.log('value chart', value);
    })
    // this.http.post('/myCrude/get-curah-hujan-chart', param, {}).subscribe(value => {
    //   console.log('value chart', value);
    // })
    console.log('param', param, myNewCurahHujanService.listSummaryNewCurahHujan);
  }

  ngOnInit(): void {
    this.listYears = [];
    this.myNewCurahHujanService.listSummaryNewCurahHujan.forEach(value => {
      this.listYears.push(
        {
          tahun: value._id,
          isSelected: false,
          toggleable: false,
        }
      )
    })
    let _index = this.listYears.findIndex(year => year.tahun === this.myNewCurahHujanService.currDate.year);
    console.log('_index', _index);
    this.listYears[_index].isSelected = true;

  }

  toggleWindow(event: any, _action: boolean) {
    console.log('Close Window: ');
    event === 'close' ? this.close.emit() : null;
  }

  private RefreshCurahHujanChart(param: any) {
    return this.http.post('/myCrude/get-curah-hujan-chart', param, {}).pipe(
      tap((value: any) => {
        console.log('value chart', value);
        this.dataChart = value[0];
        return value[0];
      })
    )
  }

  OnClickButtonSelectedNew(event: any, _year: any) {
    console.log('event', event, _year);
    this.listYears[event].isSelected = !this.listYears[event].isSelected;
    console.log('click year', this.listYears);
    let filter: any[] = []
    this.listYears.forEach(year => {
        if (year.isSelected) {
          filter.push({tahun: year.tahun})
        }
      }
    )
    let param = {
      collectionName: this.database,
      query: {$or: filter}
    }
    this.RefreshCurahHujanChart(param).subscribe(value => {
      console.log('value chart', value);
    })
  }
}

class DataMonthlyChartClass {
  _id: string;
  color: string[];
  labelX: string[];
  items: valueChartClass[];
  constructor() {
    this._id = 'chart-view)';
    this.color = ['#D35400', '#2980B9', '#8E44AD',
      '#F1C40F', '#FF6347', '#696969',
      '#FF1493', '#1ABC9C', '#689F38',
      '#EF6C00', '#26A69A', '#4FC3F7'];
    this.labelX = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.items = new Array<valueChartClass>(new valueChartClass());
  }
}

class valueChartClass {
  year: number;
  data: number[];

  constructor() {
    this.year = new Date().getFullYear();
    this.data = new Array<number>(12).fill(0);
  }
}

class ListYearsClass {
  tahun: number;
  isSelected: boolean;
  toggleable: boolean;

  constructor() {
    this.tahun = new Date().getFullYear();
    this.isSelected = true;
    this.toggleable = true;
  }
}
