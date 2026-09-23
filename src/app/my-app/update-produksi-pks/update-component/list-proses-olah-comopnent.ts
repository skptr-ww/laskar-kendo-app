import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {MyProdPksService} from '../my-prod-pks.service';
import {HttpClient} from '@angular/common/http';
import {SummaryPksOlahClass} from '../update-produksi-pks.class';
import {Observable} from 'rxjs';
import {date} from 'zod';
import {CurrDateClass} from '../../../my-app.class';

@Component({
  selector: 'app-list-proses-olah-comopnent',
  standalone: false,
  template: `
    <kendo-grid
      [data]="myProdPksService.summaryDataPksOlah.items"
      [selectable]=" {mode: 'single'}"
      (selectionChange)="OnSelectedGrid($event)"
      [(selectedKeys)]="selectedKeysGrid"
      kendoGridSelectBy class="shadow-xl">
      <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
               [style]="{width: '100%'}">Tanggal Olah</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="text-center font-grid-value  sh-text text-yellow-500">{{dataItem.tgl | date: 'dd MMM yyy'}}</div>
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
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">TBS Loading</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.tbs_prev  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_tbs_prev | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Tbs Terima</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.tbs_trma  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_tbs_trma | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Total TBS</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ (dataItem.tbs_prev + dataItem.tbs_trma)  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
              {{ (myProdPksService.summaryDataPksOlah.total_tbs_prev + myProdPksService.summaryDataPksOlah.total_tbs_trma) | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Tbs Olah</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.tbs_olah  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_tbs_olah | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Tbs Sisa</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.tbs_sisa  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_tbs_olah | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>

      <kendo-grid-column [headerClass]="'text-center'" [width]="80"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">CPO Produksi</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-center">
            <span>{{ dataItem.cpo_prod  | number: '1.0-0' }}&nbsp;&nbsp;-&nbsp;&nbsp;</span>
            @if(dataItem.alb_prod >= 5){
              <span class="text-orange-500">{{ dataItem.alb_prod | number: '1.2-2' }}&nbsp;%&nbsp;&nbsp;-</span>
            }@else {
              <span class="text-white">{{ dataItem.alb_prod | number: '1.2-2' }}&nbsp;%&nbsp;&nbsp;-</span>
            }
            <span>&nbsp;&nbsp;-&nbsp;&nbsp;{{ dataItem.air_prod | number: '0.2-2' }}&nbsp;%</span>

          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-center text-white">
            {{ myProdPksService.summaryDataPksOlah.total_cpo_prod | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">CPO Rendemen</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          @if(dataItem.cpo_rend <= 21.00) {
            <div class="font-grid-value  sh-text text-right text-orange-500">
              {{ dataItem.cpo_rend  | number: '0.2-2' }}&nbsp;%
            </div>
          }@else {
            <div class="font-grid-value  sh-text text-right text-green-400">
              {{ dataItem.cpo_rend  | number: '0.2-2' }}&nbsp;%
            </div>
          }
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          @if(myProdPksService.summaryDataPksOlah.avg_cpo_rend_pr <= 21.00) {
            <div class="sh-text font-grid-footer text-right text-orange-500">
              {{ myProdPksService.summaryDataPksOlah.avg_cpo_rend_pr | number: '0.2-2' }}%
            </div>
          }@else {
            <div class="sh-text font-grid-footer text-right text-green-300">
              {{ myProdPksService.summaryDataPksOlah.avg_cpo_rend_pr | number: '0.2-2' }}%
            </div>
          }
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">CPO Sales</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.sales_cpo  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_sales_cpo | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">CPO Stok</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.cpo_stok  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            <!--            {{ summaryDataPksOlah.total_cpo_stok | number: '0.0-0' }}-->
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">PK Produksi</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.pk_prod  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_pk_prod | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">PK Rendemen</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          @if(dataItem.pk_rend <= 4.49){
            <div class="font-grid-value  sh-text text-right text-orange-500">
              {{ dataItem.pk_rend  | number: '1.2-2' }}&nbsp;%
            </div>
          }@else {
            <div class="font-grid-value  sh-text text-right text-blue-300">
              {{ dataItem.pk_rend  | number: '1.2-2' }}&nbsp;%
            </div>

          }
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
              {{ myProdPksService.summaryDataPksOlah.avg_pk_rend_pr | number: '1.2-2' }}%
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">PK Sales</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.sales_pk  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            {{ myProdPksService.summaryDataPksOlah.total_sales_pk | number: '0.0-0' }}
          </div>
        </ng-template>
      </kendo-grid-column>
      <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                         [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                         [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
        <ng-template kendoGridHeaderTemplate>
          <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">PK Stok</div>
        </ng-template>
        <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
          <div class="font-grid-value  sh-text text-right">
            {{ dataItem.pk_stok  | number: '1.0-0' }}
          </div>
        </ng-template>
        <ng-template kendoGridFooterTemplate>
          <div class="sh-text font-grid-footer text-right text-white">
            <!--            {{ summaryDataPksOlah.total_pk_stok | number: '0.0-0' }}-->
          </div>
        </ng-template>
      </kendo-grid-column>
    </kendo-grid>
  `,
  styleUrls: [ `../../../my-app/my-grid-style.css`],
})

export class ListProsesOlahComopnent implements OnInit, OnChanges{
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  @Input() user: string = '';
  @Input() isRefresh: boolean = false;
  @Output() isUpdate: EventEmitter<any> = new EventEmitter();
  // summaryDataPksOlah: SummaryPksOlahClass = new SummaryPksOlahClass();
  selectedKeysGrid: number[] = [];
  constructor(
    public myProdPksService: MyProdPksService,
    private http: HttpClient
  ) {
    let param = {
      collectionName: 'lsk-pks-olah',
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.user
    }
    this.myProdPksService.RefreshSummarydataPksOlah(param)

  }

  ngOnInit(): void {
    console.log('summaryDataPksOlah: refresh', );
  }


  ngOnChanges(changes: SimpleChanges): void {
    let param = {
      collectionName: 'lsk-pks-olah',
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.user
    }
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      console.log('currDate berubah', this.currDate);
      this.myProdPksService.RefreshSummarydataPksOlah(param);
    }
    if(changes['isRefresh'] && !changes['isRefresh'].firstChange) {
      console.log('isRefresh berubah');
      this.myProdPksService.RefreshSummarydataPksOlah(param);
      this.isRefresh = false;
    }
  }

  // private refreshSummarydataPksOlah() {
  //   let param = {
  //     collectionName: 'lsk-pks-olah',
  //     month: this.currDate.month,
  //     year: this.currDate.year,
  //     user: this.user
  //   }
  //   this.http.post('/mainDashboard/get-pks-proses-by-day-month-year', param, {}).subscribe({
  //     next: (value: any) => {
  //       console.log('summaryDataPksOlah: ', value);
  //       if(value.length == 0) {
  //         this.myProdPksService.summaryDataPksOlah = new SummaryPksOlahClass();
  //       } else {
  //         this.myProdPksService.summaryDataPksOlah = value[0];
  //       }
  //     },
  //     error: error => {
  //       console.log('error: ', error);
  //     },
  //     complete: () => {
  //
  //     }
  //   })
  // }

  OnSelectedGrid(event: any) {
    // console.log('selectedKeysGrid: ', this.selectedKeysGrid, "event .......", event.selectedRows[0].dataItem);
    const item = event.selectedRows[0].dataItem;
    const optionsSelected = {
      changeDate: item.tgl_str,
    }

    // console.log('item selectedRow =======: ', item);
    let param = {
      collectionName: 'lsk-pks-olah',
      query: {
        _id: item._id
      }
    }
    let _isUpdate = false;
    this.http.post('/myApp/find-query', param, {}).subscribe({
      next: (value: any) => {
        // console.log('value search _id: ', value);
        if(value.length == 0) {
          _isUpdate = false;
          // console.log('value search _id: ', value);
        } else {
          _isUpdate = true;
          this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah(value[0]);
        }
      }, error: error => {
        console.log('error Girid Selected: ', error);
      },
      complete: () => {
        this.isUpdate.emit(item);
      }
    })
  }

  protected readonly date = date;
}
