import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CurrDateClass} from '../my-app.class';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {SummaryPksOlahClass} from '../my-app/update-produksi-pks/update-produksi-pks.class';
import {printIcon, xIcon} from '@progress/kendo-svg-icons';

@Component({
  selector: 'app-pks-proses-olah-comopnent',
  standalone: false,
  template: `
    <div class="mt-5">
      <div class="grid grid-cols-3 gap-3 justify-between items-center">
        <div class="flex justify-start">
          <button kendoButton [themeColor]="'success'" [svgIcon]="icon.print"><span class="sh-text ft-monserrat-16" (click)="ButtonClose()">Print</span></button>
        </div>
        <div class="sh-text text-center font-bold text-lg">
          <kendo-datepicker
            [(ngModel)]="currDate.date"
            format="MMM yyyy"
            [style]="{width: '150px'}"
            activeView="year"
            bottomView="year"
            [max]="maxDate"
            (valueChange)="DateChange()"
            class="sh-icon">
          </kendo-datepicker>
        </div>
        <div class="flex justify-end">
            <button kendoButton [themeColor]="'primary'" [svgIcon]="icon.close"><span class="sh-text ft-monserrat-16" (click)="ButtonClose()">Close</span></button>
        </div>
      </div>
    </div>
    <div class="mt-5">
      <div class="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-1 sm:grid-cols-1 gap-3">
        <div class="w-full">
          <kendo-card class="sh-icon" [style]="{width: '100%'}">
            <kendo-card-header>
              <span class="ft-monserrat-16 sh-text text-blue-300">PKS Olah</span>
            </kendo-card-header>
            <kendo-card-body>
            <kendo-grid
              [data]="dataPksOlah.items"
              [selectable]=" {mode: 'single'}"
              [loading]="isLoadingGrid"
              [(selectedKeys)]="selectedKeysGrid1"
              kendoGridSelectBy class="shadow-xl">
              <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
                       [style]="{width: '100%'}">{{dataPksOlah._id}}</div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="text-center font-grid-value  sh-text text-blue-300">{{dataItem.tgl | date: 'dd'}}</div>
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
                    {{ dataPksOlah.total_tbs_prev | number: '0.0-0' }}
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
                    {{ dataPksOlah.total_tbs_trma | number: '0.0-0' }}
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
                    {{ (dataPksOlah.total_tbs_prev + dataPksOlah.total_tbs_trma) | number: '0.0-0' }}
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
                    {{ dataPksOlah.total_tbs_olah | number: '0.0-0' }}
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
<!--                    {{ (dataPksOlah.total_tbs_prev + dataPksOlah.total_tbs_trma - dataPksOlah.total_tbs_olah) | number: '0.0-0' }}-->
                  </div>
                </ng-template>
              </kendo-grid-column>

            </kendo-grid>
            </kendo-card-body>
          </kendo-card>
        </div>
        <div class="w-full">
          <kendo-card class="sh-icon" [style]="{width: '100%'}">
            <kendo-card-header>
              <span class="ft-monserrat-16 sh-text text-orange-500">Produksi CPO</span>
            </kendo-card-header>
            <kendo-card-body>
              <kendo-grid
                [data]="dataPksOlah.items"
                [selectable]=" {mode: 'single'}"
                [loading]="isLoadingGrid"
                [(selectedKeys)]="selectedKeysGrid1"
                kendoGridSelectBy class="shadow-xl">
                <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
                         [style]="{width: '100%'}">{{dataPksOlah._id}}</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="text-center font-grid-value  sh-text text-orange-500">{{dataItem.tgl | date: 'dd'}}</div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text fmontserrat-400 text-right text-white font-grid-header">
                      TOTAL
                    </div>
                  </ng-template>
                </kendo-grid-column>
<!--                <kendo-grid-column [headerClass]="'text-center'" [width]="60"-->
<!--                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"-->
<!--                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">-->
<!--                  <ng-template kendoGridHeaderTemplate>-->
<!--                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Tbs Olah</div>-->
<!--                  </ng-template>-->
<!--                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">-->
<!--                    <div class="font-grid-value  sh-text text-right">-->
<!--                      {{ dataItem.tbs_olah  | number: '1.0-0' }}-->
<!--                    </div>-->
<!--                  </ng-template>-->
<!--                  <ng-template kendoGridFooterTemplate>-->
<!--                    <div class="sh-text font-grid-footer text-right text-white">-->
<!--                      {{ dataPksOlah.total_tbs_olah | number: '0.0-0' }}-->
<!--                    </div>-->
<!--                  </ng-template>-->
<!--                </kendo-grid-column>-->
                <kendo-grid-column [headerClass]="'text-center'" [width]="100"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Produksi</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-center">
                      <div class="grid grid-cols-2">
                        <div class="text-right">{{ dataItem.cpo_prod  | number: '1.0-0' }}</div>
                        @if(dataItem.alb_prod >= 5){
                          <div class="text-orange-500 text-center">{{ dataItem.alb_prod | number: '1.2-2' }}%</div>
                        }@else {
                          <div class="text-white text-center">{{ dataItem.alb_prod | number: '1.2-2' }}%</div>
                        }
                      </div>

<!--                      <span>&nbsp;&nbsp;-&nbsp;&nbsp;{{ dataItem.air_prod | number: '0.2-2' }}%</span>-->

                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-center text-white">
                      {{ dataPksOlah.total_cpo_prod | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Rendemen</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    @if(dataItem.cpo_rend <= 21.00) {
                      <div class="font-grid-value  sh-text text-right text-orange-500">
                        {{ dataItem.cpo_rend  | number: '0.2-2' }}%
                      </div>
                    }@else {
                      <div class="font-grid-value  sh-text text-right">
                        {{ dataItem.cpo_rend  | number: '0.2-2' }}%
                      </div>
                    }
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    @if(dataPksOlah.avg_cpo_rend_pr <= 21.00) {
                      <div class="sh-text font-grid-footer text-right text-orange-500">
                        {{ dataPksOlah.avg_cpo_rend_pr | number: '0.2-2' }}
                      </div>
                    }@else {
                      <div class="sh-text font-grid-footer text-right text-white">
                        {{ dataPksOlah.avg_cpo_rend_pr | number: '0.2-2' }}
                      </div>
                    }
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Stok</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.cpo_stok + dataItem.sales_cpo | number: '1.0-0' }}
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
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Sales</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.sales_cpo  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.total_sales_cpo | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Sisa</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right text-orange-500">
                      {{ dataItem.cpo_stok  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                    </div>
                  </ng-template>
                </kendo-grid-column>

              </kendo-grid>
            </kendo-card-body>
          </kendo-card>
        </div>
        <div class="w-full">
          <kendo-card class="sh-icon" [style]="{width: '100%'}">
            <kendo-card-header>
              <span class="ft-monserrat-16 sh-text text-green-500">Produksi Palm Kernel (PK)</span>
            </kendo-card-header>
            <kendo-card-body>
              <kendo-grid
                [data]="dataPksOlah.items"
                [selectable]=" {mode: 'single'}"
                [(selectedKeys)]="selectedKeysGrid1"
                [loading]="isLoadingGrid"
                kendoGridSelectBy class="shadow-xl">
                <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
                         [style]="{width: '100%'}">{{dataPksOlah._id}}</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="text-center font-grid-value  sh-text text-green-500">{{dataItem.tgl | date: 'dd'}}</div>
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
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Tbs Olah</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.tbs_olah  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.total_tbs_olah | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Produksi</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.pk_prod  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.total_pk_prod | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Rendemen</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.pk_rend  | number: '1.2-2' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.avg_pk_rend_pr | number: '1.2-2' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Stok</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.pk_stok +  dataItem.sales_pk  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.total_sales_pk | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Sales</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right">
                      {{ dataItem.sales_pk  | number: '1.0-0' }}
                    </div>
                  </ng-template>
                  <ng-template kendoGridFooterTemplate>
                    <div class="sh-text font-grid-footer text-right text-white">
                      {{ dataPksOlah.total_sales_pk | number: '0.0-0' }}
                    </div>
                  </ng-template>
                </kendo-grid-column>
                <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                   [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                   [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                  <ng-template kendoGridHeaderTemplate>
                    <div class="sh-text fmontserrat-400 text-center text-white font-grid-header" [style]="{width: '100%'}">Sisa</div>
                  </ng-template>
                  <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                    <div class="font-grid-value  sh-text text-right text-green-500">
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
            </kendo-card-body>
          </kendo-card>
        </div>
      </div>
    </div>
  `,
  styleUrl: '../my-app/my-grid-style.css',
})
export class PksProsesOlahComopnent {
  @Input() user: string = 'SKPTR';
  @Output() close: EventEmitter<any> = new EventEmitter<any>();

  currDate: CurrDateClass = new CurrDateClass(new Date());
  icon: any = {
    close: xIcon,
    print: printIcon
  }

  selectedKeysGrid1: any[] = [];
  selectedKeysGrid2: any[] = [];
  selectedKeysGrid3: any[] = [];

  isLoadingGrid: boolean = false;
  dataPksOlah: SummaryPksOlahClass = new SummaryPksOlahClass();

  constructor(
    private http: HttpClient
  ) {
    this.refreshData();
  }

  private refreshData() {
    this.isLoadingGrid = true;
    let param = {
      collectionName: 'lsk-pks-olah',
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.user
    }
    this.GetDataPksOlahByDateMonthYear(param).subscribe({
      next: (data) => {
        // Handle the retrieved data
        if(data.length > 0) {
          this.dataPksOlah = data[0];
        } else {
          this.dataPksOlah = new SummaryPksOlahClass();
        }
        //console.log('Data Proses PKS Olah', this.dataPksOlah);

      },
      error: (error) => {
        console.error('Error fetching PKS Olah data:', error);
        // Handle any errors
      },
      complete: () => {
        //console.log('Fetching PKS Olah data completed.');
        this.isLoadingGrid = false;
        // Handle completion if needed
      }
    });
  }

  GetDataPksOlahByDateMonthYear(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-pks-proses-by-day-month-year', param, {})
  }

  ButtonClose() {
    this.close.emit(false);
  }

  DateChange() {
    this.currDate = new CurrDateClass(this.currDate.date);
    //console.log('Date Change', this.currDate);
    this.refreshData();
  }

  get maxDate(): Date {
    const date = new Date();

    return new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,    // hari terakhir bulan
      23,   // jam 23
      0,    // menit 0
      0,    // detik 0
      0     // millisec 0

    );
  }
}
