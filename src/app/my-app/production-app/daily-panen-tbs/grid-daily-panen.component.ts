import {Component, EventEmitter, Input, Output} from '@angular/core';
import {DailyPanenClass} from '../production-app.class';
import {MyAppService} from '../../../my-app.service';
import {ProductionService} from '../production.service';
import {HttpClient} from '@angular/common/http';
import {pencilIcon, trashIcon} from '@progress/kendo-svg-icons';
import {DialogTypeClass} from '../../dialog-modal-app';
import {MyButtonClass} from '../../../my-app.class';

@Component({
  selector: 'app-grid-daily-panen',
  standalone: false,
  template: `
    <app-dialog-modal-app [dialog]="showDialogModal" [showDialog]="showDialogModal.show" (actionDialog)="CloseModalDialog($event)"></app-dialog-modal-app>
    <section id="grid-daily-panen" class="mt-3">
      <div class=" w-full border-1 border-gray-600 rounded-xs p-3 bg-gray-800 relative">
        <div class="text-center mb-3">
          <span class="ft-header-monserrat-18 text-center text-green-500">Tanggal Panen</span>
          @if (myProdService.currDate.nmHari == 'Minggu') {
            <span
              class="ft-header-monserrat-18 text-center text-red-500">&nbsp;&nbsp;{{ myProdService.currDate.nmHari }}</span>
          } @else {
            <span
              class="ft-header-monserrat-18 text-center text-blue-500">&nbsp;&nbsp;{{ myProdService.currDate.nmHari }}</span>
          }
          <span
            class="ft-header-monserrat-18 text-center text-orange-500">&nbsp;&nbsp;{{ myProdService.frmDailyPanen.get('tgl_pn')?.value | date: 'dd MMM yyyy' }}</span>
        </div>

        <kendo-grid [data]="data.items"
                    [selectable]="{mode: 'single'}"
                    kendoGridSelectBy
                    class=" sh-icon"
                    [(selectedKeys)]="selectedTable2Keys"
                    (selectionChange)="InputValueChange($event)"
                    [height]="heightGrid2"
                    [loading]="isLoadingGrid2">
          <kendo-grid-column [headerClass]="'text-center'" [width]="40"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="sh-text font-grid-header text-center" [style]="{width: '100%'}">NO</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
              <div class="text-center font-grid-value  sh-text">{{ rowIndex + 1 }}</div>
            </ng-template>
            <ng-template kendoGridFooterTemplate>
              <div class="sh-text font-grid-header text-center text-green-200"
                   [style]="{'width': '200%', 'text-align': 'center'}">
                TOTAL&nbsp;&nbsp;{{ data.items.length }}
              </div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="40"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">Id</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.id_blok }}</div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="80"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'border-left': 'none', 'overflow': 'visible'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold font-grid-header text-center sh-text" [style]="{width: '100%'}">Blok</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-center fquicksand-400 font-bold sh-txt">{{ dataItem.blok }}</div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="100"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff', 'borderLeft': 'none', 'overflow': 'visible'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">Pemanen</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-left fquicksand-400 font-bold sh-txt">{{ dataItem.nm_pn }}</div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">JJG</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-right fquicksand-400 font-bold sh-txt">{{ dataItem.jml_jjg | number: '1.0-0' }}
              </div>
            </ng-template>
            <ng-template kendoGridFooterTemplate>
              <div class="sh-text font-grid-header text-right text-green-200">
                {{ data.tot_jjg | number: '1.0-0' }}
              </div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="40"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">BJR</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-right fquicksand-400 font-bold sh-txt">{{ dataItem.bjr | number: '1.0-0' }}</div>
            </ng-template>
            <ng-template kendoGridFooterTemplate>
              <div class="sh-text font-grid-header text-right text-green-200">
                {{ data.bjr_rata | number: '1.0-0' }}
              </div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">Berat</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-right fquicksand-400 font-bold sh-txt">{{ dataItem.kg_brt | number: '1.0-0' }}
              </div>
            </ng-template>
            <ng-template kendoGridFooterTemplate>
              <div class="sh-text font-grid-header text-right text-green-200">
                {{ data.tot_brt | number: '1.0-0' }}
              </div>
            </ng-template>
          </kendo-grid-column>
          <kendo-grid-column [headerClass]="'text-center'" [width]="100"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">Mandor</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem>
              <div class="text-center fquicksand-400 font-bold sh-txt text-orange-500">{{ dataItem.mdr_pn }}</div>
            </ng-template>

          </kendo-grid-column>

          <kendo-grid-column [headerClass]="'text-center'" [width]="80"
                             [headerStyle]="{'background-color': '#7e47d6', 'color': '#F3E5F5'}"
                             [footerStyle]="{'background-color': '#1B5E20', 'color': '#fff'}">
            <ng-template kendoGridHeaderTemplate>
              <div class="font-bold sh-txt font-grid-header text-center sh-text" [style]="{width: '100%'}">Action</div>
            </ng-template>
            <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
              <div kendoTooltip class="text-center" title="delete">
                <button kendoButton [svgIcon]="trashIcon" [size]="'small'" title="delete" themeColor="warning"
                        (click)="MyButtonAction({data: dataItem, index: rowIndex},'delete')"></button>&nbsp;
                <button kendoButton [svgIcon]="pencilIcon" [size]="'small'" title="edit" themeColor="tertiary"
                        (click)="MyButtonAction({data: dataItem, index: rowIndex}, 'edit')"></button>
              </div>
            </ng-template>

          </kendo-grid-column>
        </kendo-grid>


      </div>
    </section>
  `,
  styleUrl: '../../my-grid-style.css',
  // providers: [ProductionService]
})
export class GridDailyPanenComponent {
  @Input() data: DailyPanenClass = new DailyPanenClass();
  @Input() isLoadingGrid2: boolean = false;
  @Output() valueChange = new EventEmitter<any>();
  @Input() selectedTable2Keys: any[] = [];
  @Input() heightGrid2: number = 700;
  public showDialog: boolean = false;
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);

  constructor(
    public myAppService: MyAppService,
    public myProdService: ProductionService,
    private http: HttpClient
  ) {
  }

  InputValueChange(event: any) {
    let index = event.selectedRows[0].index;
    // console.log('InputValueChange', event, index);
    // console.log('listDailyPanen', this.data.items[index]);

  }

  MyButtonAction(event: any, options: 'save' | 'clear' | 'delete' | 'submit' | 'edit') {
    switch (options) {
      case 'edit':
        this.isLoadingGrid2 = true;
        let param = {
          collectionName: 'lsk-daily-panen',
          query: {_id: event.data._id},
        }
        this.http.post('/myApp/find-query', param, {}).subscribe({
          next: (res: any) => {
            console.log('res', res);
            this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.myAppService.company, res[0]);
          }, error: (err: any) => {

          },complete: () => {
            this.isLoadingGrid2 = false;
            let _emit = {
              id: "event edit-delete-update-daily-panen",
              tgl_pn: this.myProdService.currDate.date,
              from: 'edit'
            }
            this.valueChange.emit(_emit);
          }
        })
        break;
      case 'delete':
        console.log('delete', event);
        this.selectedTable2Keys = [event.index];
        this.showDialogModal = new DialogTypeClass('delete', ['Anda yakin ....', 'Delete record, data will be lost forever', 'Cek Summary Daily Panen utk di edit'], true);
        console.log('showDialogModal', event);
        console.log('array selected', this.selectedTable2Keys);
        let _id = event.data._id;
        console.log('delete data .........', _id);
        break;

    }
  }

  CloseModalDialog(event: any) {
    this.showDialogModal.type = 'delete';
    this.showDialogModal.show = false;
    let _emit = {
      id: "edit-delete-update-daily-panen",
      tgl_pn: this.myProdService.currDate.date,
      status: 'delete'
    }
    switch (event) {
      case 'submit':
        // console.log('delete data selected submit .....');
        let _id = this.data.items[this.selectedTable2Keys[0]]._id;
        this.isLoadingGrid2 = true;
        this.http.delete('/myApp/delete-one/' + 'lsk-daily-panen' + '/' + _id).subscribe({
          next: (data: any) => {
            console.log('Delete Daily Panen', data);
            this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.myAppService.company);
          }, error: error => {
            console.log(error);
          }, complete: () => {
            console.log('complete');
            this.isLoadingGrid2 = false;
            this.valueChange.emit(_emit);
          }
        })

        break;
      case 'cancel':
    }

  }

  protected readonly trashIcon = trashIcon;
  protected readonly pencilIcon = pencilIcon;




}
