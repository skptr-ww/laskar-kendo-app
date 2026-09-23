import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {CurahHujanService} from './curah-hujan.service';
import {HttpClient} from '@angular/common/http';
import {Legend} from '@progress/kendo-angular-charts';
import {tap} from 'rxjs';
import {MyAppService} from '../../my-app.service';

@Component({
  selector: 'app-curah-hujan-monthly-chart',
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
          Chart {{ myCurahHujanService.currDate.year }}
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
          @for (year of myCurahHujanService.listYearSelected; track year._id; let i = $index) {
            <button kendoButton [toggleable]="year.isToggleable" [selected]="year.isSelected"
                    (click)="OnClickButtonSelectedNew(i, year)">{{ year._id }}
            </button>
          }
        </kendo-buttongroup>
      </div>
      <div class="mt-3" style="display: flex; flex-direction: column; height: 100%">
<!--        <section id="container-chart">-->
          @if (isLoading) {
            <div class="k-modal-panel">
              <div class="k-modal-panel-mask"></div>
            </div>
          }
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
<!--        </section>-->
      </div>
    </kendo-window>

  `,
  styles: ``,
})
export class CurahHujanMonthlyChart implements OnInit{
  @Output() close = new EventEmitter();
  @Input() database: string = "lsk-curah-hujan";
  dataChart: DataMonthlyChartClass;
  buttonYearSelections: 'single' | 'multiple' = 'multiple';
  listYears: number[] = [];

  windowTop = 320
  windowLeft = 950;
  legend: Legend = {
    position: 'bottom',
    visible: true,
    align: 'center',
  }
  isLoading: boolean = false;

  constructor(
    public myCurahHujanService: CurahHujanService,
    private myAppService: MyAppService,
    private http: HttpClient
  ) {
    console.log('Chart Monthly', this.myCurahHujanService.currDate.year);
    this.dataChart = new DataMonthlyChartClass();
  }

  ngOnInit(): void {
    this.listYears = [];
    console.log('list year selected', this.myCurahHujanService.listYearCurahHujan);
    this.myCurahHujanService.listYearCurahHujan.forEach(value => {
      this.myCurahHujanService.listYearSelected.push({
        _id: value.year,
        isSelected: false,
        isToggleable: false
      })
    })
    this.myCurahHujanService.listYearSelected[0].isSelected = true;

    this.RefreshCurahHujanMonthChart(this.setParamYearSelected()).subscribe(value => {
      this.dataChart = value[0]
      setTimeout(() => {
        this.isLoading = false;
      }, 500)
    })

  }

  private setParamYearSelected(): any {
    let _yearSelected: number[] = []
    this.myCurahHujanService.listYearSelected.forEach(year => {
        if (year.isSelected) {
          _yearSelected.push(year._id)
        }
      }
    )
    return {
      collectionName: "lsk-curah-hujan-01",
      filter: {
        tahun: {$in: _yearSelected},
        divisi: this.myAppService.defCompany.divisi
      }
    }
  }

  OnClickButtonSelectedNew(event: any, _year: any) {
    console.log('event', event, _year);
    this.myCurahHujanService.listYearSelected[event].isSelected = !this.myCurahHujanService.listYearSelected[event].isSelected;
    this.RefreshCurahHujanMonthChart(this.setParamYearSelected()).subscribe(value => {
      // this.dataChart = value[0];
      setTimeout(() => {
        this.isLoading = false;
      }, 500)
    })
  }

  private RefreshCurahHujanMonthChart(param: any) {
    console.log('param monthly chart', param);
    this.isLoading = true;
    return this.http.post('/myCrude/get-curah-hujan-monthly-chart', param, {}).pipe(
      tap((value: any) => {
        console.log('value chart', value[0]);
        this.dataChart = value[0];
        return value;
      })
    )
  }


  toggleWindow(event: any, _action: boolean) {
    console.log('Close Window: ');
    event === 'close' ? this.close.emit() : null;
  }

}


class DataMonthlyChartClass {
  _id: string;
  color: string[];
  labelX: string[];
  items: valueChartClass[];
  constructor() {
    this._id = 'chart-view)';
    this.color = [
      "#2196F3", "#FFEB3B", "#8BC34A", "#FF5722",
      "#607D8B", "#E91E63", "#673AB7", "#00BCD4",
      "#CDDC39", "#FF5722", "#3F51B5", "#9E9E9E"
    ];
    this.labelX = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.items = new Array<valueChartClass>(new valueChartClass());
  }
}

class valueChartClass {
  year: number;
  data: number[];

  constructor() {
    this.year = new Date().getFullYear();
    // this.data = new Array<number>(12).fill(0);
    this.data = [];

  }
}

class ListYearCurahHujanClass {
  _id: number; // Year
  isSelected: boolean;
  isToggleable: boolean
  constructor() {
    this._id = new Date().getFullYear();
    this.isSelected = false;
    this.isToggleable = false;
  }
}
