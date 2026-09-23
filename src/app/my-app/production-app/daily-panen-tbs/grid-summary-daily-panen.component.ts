import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ProductionService} from '../production.service';
import {
  chevronLeftIcon, chevronRightIcon,
  cleanOutlineIcon,
  fileAddIcon,
  minusIcon,
  pencilIcon,
  plusIcon,
  saveIcon, SVGIcon,
  trashIcon
} from '@progress/kendo-svg-icons';
import {DailyPanenSummaryTbsClass, SummaryDailyPanenSummaryTbsClass} from './daily-panen-tbs.class';
import {HttpClient} from '@angular/common/http';
import _ from 'lodash';

@Component({
  selector: 'app-grid-summary-daily-panen',
  standalone: false,
  template: `
    <section id="summary-daily-panen">
      <div class="mt-3 w-full border-1 border-gray-600 rounded-xs p-3 bg-gray-800">
        <div class="grid grid-cols-5 gap-1">
          <div class="col-span-1"></div>
          <div class="flex justify-center col-span-3">
            <div class="ft-header-monserrat-18 text-center text-orange-500">Summary Daily Panen</div>
            <!--            <div class="ft-header-monserrat-16 text-center text-blue-500 sh-text"> Tanggal Panen {{myProdService.currDate.date | date: 'dd MMM yyyy'}}</div>-->
          </div>
          <div class="col-span-1 text-right">
            @if (isUpdateSummary) {
              <!--              Update-->
              <button kendoButton [themeColor]="'success'" [svgIcon]="pencilIcon" (click)="UpdateSummaryDailyPanen()">
                Update
              </button>
            } @else {
              <!--              Save-->
              <button kendoButton [themeColor]="'primary'" [svgIcon]="saveIcon" (click)="UpdateSummaryDailyPanen()">
                Save
              </button>
            }
          </div>
        </div>
        <section id="grid-summary-daily-panen" class="mt-2">
          <kendo-grid [data]="data.items"
                      [height]="heightGrid3"
                      [loading]="isLoadingGrid4"
                      class="shadow-xl sh-icon">
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Id Blok</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.id_blok }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200"
                     [style]="{'width': '200%', 'text-align': 'center'}">
                  TOTAL
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Blok</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.blok }}</div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Ha panen</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div>
                  @if (dataItem.ha_pn == 0) {
                    <kendo-numerictextbox [(ngModel)]="dataItem.ha_pn" format="n1" class="sh-icon sh-text"
                                          (blur)="OnChangeHaPanen(dataItem)"
                                          [style]="{color: 'orange'}"></kendo-numerictextbox>
                  } @else {
                    <kendo-numerictextbox [(ngModel)]="dataItem.ha_pn" format="n1"
                                          (blur)="OnChangeHaPanen(dataItem)"
                                          [style]="{color: '#76FF03'}"></kendo-numerictextbox>
                  }
                </div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
                  {{ data.total_ha_panen | number: '1.2-2' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Ha Area __</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.ha_area | number: '1.1-1' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
                  {{ data.total_ha_panen | number: '1.2-2' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Pemanen</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.tot_pmn | number: '0.0-0' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
                  {{ data.total_pmn | number: '0.0-0' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">Janjang --</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.tot_jjg | number: '1.0-0' }}</div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
                  {{ data.total_brt | number: '1.0-0' }}
                </div>
              </ng-template>
            </kendo-grid-column>
            <kendo-grid-column [headerClass]="'text-center bg-green-600/40'" [width]="20"
                               [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
              <ng-template kendoGridHeaderTemplate>
                <div class="font-bold sh-txt fquicksand-500 text-center" [style]="{width: '100%'}">BJR</div>
              </ng-template>
              <ng-template kendoGridCellTemplate let-dataItem>
                <div
                  class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.tot_brt / dataItem.tot_jjg | number: '1.1-1' }}
                </div>
              </ng-template>
              <ng-template kendoGridFooterTemplate>
                <div class="sh-text font-grid-header text-center text-green-200">
                  {{ data.avg_bjr | number: '1.0-0' }}
                </div>
              </ng-template>
            </kendo-grid-column>
          </kendo-grid>
        </section>
      </div>
    </section>
  `,
  styleUrl: '../../my-grid-style.css',
})
export class GridSummaryDailyPanenComponent {
  public saveIcon = saveIcon;
  public updateIcon = pencilIcon;
  private _dataSummary: SummaryDailyPanenSummaryTbsClass = new SummaryDailyPanenSummaryTbsClass();
  // public icon = {
  //   plus: plusIcon,
  //   minus: minusIcon,
  //   fileAdd: fileAddIcon,
  //   pencil: pencilIcon,
  //   save: saveIcon,
  //   clean: cleanOutlineIcon,
  //   prev: chevronLeftIcon,
  //   next: chevronRightIcon
  // };
  @Input() data: SummaryDailyPanenSummaryTbsClass = new SummaryDailyPanenSummaryTbsClass();
  @Input() heightGrid3: number = 150;
  @Input() isUpdateSummary: boolean = false;
  @Input() isLoadingGrid4: boolean = false;
  @Output() valueChange = new EventEmitter<any>();
  protected readonly pencilIcon = pencilIcon;

  constructor(
    public myProdService: ProductionService,
    private http: HttpClient
  ) {
    // console.log('data in grid-summary =======', this.data);
  }

  public SaveUpdateSummaryDailyPanen() {

  }


  UpdateSummaryDailyPanen() {
    console.log('UpdateSummaryDailyPanen');
    let param = {
      collectionName: 'lsk-daily-panen-summary',
      documents: this.data.items,
    }
    if (this.isUpdateSummary) {
      console.log('UpdateSummaryDailyPanen');
      this.getDataSummaryDailyPanenSummary();
      // console.log('data in grid-summary =======', this.data);
    } else {
      // console.log('SaveSummaryDailyPanen');
      // console.log(this.data);
      this.http.put('/myApp/insert-many', param, {}).subscribe(
        (res: any) => {
          console.log(res);
          this.isUpdateSummary = true;
          let options = {
            id: "grid-daily-panen-summary",
            isUpdate: this.isUpdateSummary,
            dataSummary: this.data,
          }
          // this.valueChange.emit(options);
        }
      )
    }
  }

  private getDataSummaryDailyPanenSummary() {
    let param = {
      collectionName: 'lsk-daily-panen-summary',
      filter: {
        id: this.myProdService.defCompany.id,
        tgl_str: this.myProdService.currDate.strDate,
      }
    }
    this.myProdService.GetSummaryDailyPanenSummary(param).subscribe({
      next: (res: any) => {
        console.log('dataSummary _dataSummary', res);
        this._dataSummary = res[0];
      },
      error: (err: any) => {
        console.log(err);
      },
      complete: () => {
        // console.log('complete');
        const bedaObj = _.differenceWith(this.data.items, this._dataSummary.items, _.isEqual);
        console.log('bedaObj', bedaObj);
        let dataUpdate = new updateDataSummaryClass()
        if (bedaObj.length > 0) {
          bedaObj.forEach((item: DailyPanenSummaryTbsClass) => {
            dataUpdate.dataArray.push({
              _id: item._id,
              update: {
                id: item.id,
                tgl_str: item.tgl_str,
                tgl_pn: new Date(item.tgl_pn),
                id_blok: item.id_blok,
                tot_brt: item.tot_brt,
                tot_pmn: item.tot_pmn,
                ha_pn: item.ha_pn,
                blok: item.blok,
                avg_bjr: item.avg_bjr,
                tot_jjg: item.tot_jjg,
                ha_area: item.ha_area,
              }
            })
          })
        }
        // console.log('dataUpdateSummary', dataUpdate);
      }

    })
  }


  OnChangeHaPanen(dataItem: any) {
  }

}

  class buttonClass {
  text: string;
  theme: any;
  icon: SVGIcon;

  constructor(options?: string) {
    switch (options) {
      case 'save':
        this.text = 'Save';
        this.theme = 'primary';
        this.icon = saveIcon;
        break;
      case 'update':
        this.text = 'Update';
        this.theme = 'success';
        this.icon = pencilIcon;
        break;
      default:
        this.text = 'Save';
        this.theme = 'primary';
        this.icon = saveIcon;
    }
  }
}

class dataSummaryItemssClass {
  _id: string;
  update: {
    id: string;
    tgl_str: string;
    tgl_pn: Date;
    id_blok: string;
    tot_brt: number;
    tot_pmn: number;
    ha_pn: number;
    blok: string;
    avg_bjr: number;
    tot_jjg: number;
    ha_area: number;
  }

  constructor() {
    this._id = "";
    this.update = {
      id: '',
      tgl_str: '',
      tgl_pn: new Date(),
      id_blok: '',
      tot_brt: 0,
      tot_pmn: 0,
      ha_pn: 0,
      blok: '',
      avg_bjr: 0,
      tot_jjg: 0,
      ha_area: 0,
    }

  }
}

class updateDataSummaryClass {
  collectionName: string;
  dataArray: dataSummaryItemssClass[];

  constructor() {
    this.collectionName = 'lsk-daily-panen-summary';
    this.dataArray = [];
  }
}
