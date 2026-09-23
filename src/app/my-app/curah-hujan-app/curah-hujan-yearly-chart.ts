import {Component, EventEmitter, Input, Output} from '@angular/core';
import {tap} from 'rxjs';
import {CurahHujanService} from './curah-hujan.service';
import {HttpClient} from '@angular/common/http';
import {WindowState} from '@progress/kendo-angular-dialog';
import {Legend} from '@progress/kendo-angular-charts';
import {MyAppService} from '../../my-app.service';

@Component({
  selector: 'app-curah-hujan-yearly-chart',
  standalone: false,
  template: `
    <kendo-window
      [(top)]="windowTop" [(left)]="windowLeft"
      [width]="700"
      [height]="500"
      [(state)]="windowState"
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
        <div class="text-orange-500 font-grid-header sh-text">Yearly Chart
        </div>

        <div class="ml-auto">
          <button kendoWindowMinimizeAction themeColor="success"></button>
          <button kendoWindowRestoreAction></button>
          <button kendoWindowCloseAction themeColor="error" (click)="toggleWindow('close', true)"></button>
        </div>
      </kendo-window-titlebar>

      <div class="text-center text-green-500 sh-text ft-header-monserrat-18">YEARLY CURAH HUJAN</div>
      <div class="w-full text-center">
        <!--        <kendo-buttongroup [selection]="buttonYearSelections">-->
        <!--          @for (year of listYears; track year.tahun; let i = $index) {-->
        <!--            <button kendoButton [toggleable]="year.toggleable" [selected]="year.isSelected"-->
        <!--                    (click)="OnClickButtonSelectedNew(i, year)">{{ year.tahun }}-->
        <!--            </button>-->
        <!--          }-->
        <!--        </kendo-buttongroup>-->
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
            <kendo-chart-series-item [data]="dataChart.items[0].data" [name]="dataChart.divisi">
              <kendo-chart-series-item-tooltip>
                <ng-template let-value="value">
                  {{ value | number: '1.0-0' }}
                </ng-template>
              </kendo-chart-series-item-tooltip>

            </kendo-chart-series-item>
            <!--            @for (item of dataChart.items; track item.data; let i = $index) {-->
            <!--              <kendo-chart-series-item [data]="item.data" [color]="dataChart.color[i]" [name]="dataChart.divisi">-->
            <!--                <kendo-chart-series-item-tooltip [background]="dataChart.color[i]">-->
            <!--                  <ng-template let-value="value">-->
            <!--                    {{ value | number: '1.0-0' }}-->
            <!--                  </ng-template>-->
            <!--                </kendo-chart-series-item-tooltip>-->
            <!--              </kendo-chart-series-item>-->
            <!--            }-->
          </kendo-chart-series>
        </kendo-chart>
      </div>

    </kendo-window>
  `,
  styles: ``,
})

export class CurahHujanYearlyChart {
  @Output() close = new EventEmitter();
  @Input() database: string = "lsk-curah-hujan";

  dataChart: DataYearlyChartClass;
  windowTop = 320
  windowLeft = 100;
  public windowState: WindowState = "default";
  legend: Legend = {
    position: 'bottom',
    visible: true,
    align: 'center',
  }


  constructor(
    public myCurahHujanService: CurahHujanService,
    private myAppService: MyAppService,
    private http: HttpClient
  ) {
    console.log('Chart Yearly', this.myCurahHujanService.currDate.year);
    this.dataChart = new DataYearlyChartClass();
    let param = {
      collectionName: this.database,
      query: {
        divisi: myAppService.defCompany.divisi
      }
    }
    this.RefreshNewCurahHujanYearlyChart(param).subscribe((value: any) => {
      console.log('value chart', value);
    })

  }

  private RefreshNewCurahHujanYearlyChart(param: any) {
    return this.http.post('/myCrude/get-new-curah-hujan-yearly-chart', param, {}).pipe(
      tap((value: any) => {
        console.log('value chart', value);
        this.dataChart = value[0];
        return value[0];
      })
    )
  }


  toggleWindow(event: string, _action: boolean) {
    console.log('Close Window: ');
    this.close.emit(false);

  }

}



class itemsClass {
  data: any
}

class DataYearlyChartClass {
  _id: string;
  comp_id: string;
  comp_est: string;
  divisi: string;
  labelX: number[];
  color: string[];
  items: itemsClass[];

  constructor() {
    this._id = "chart-view";
    this.comp_id = "LSK-01";
    this.comp_est = "GME";
    this.divisi = "gms";
    this.labelX = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030];
    this.color = []
    this.items = [
      {
        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
      }
    ]
  }
}

