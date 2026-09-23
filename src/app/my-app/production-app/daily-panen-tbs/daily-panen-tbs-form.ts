import { Component, EventEmitter, Input, Output } from '@angular/core';
import {DropDownFilterSettings} from '@progress/kendo-angular-dropdowns';
import {CompanyClass, CurrDateClass} from '../../../my-app.class';
import {DialogTypeClass} from '../../dialog-modal-app';
import {ProductionService} from '../production.service';
import {HttpClient} from '@angular/common/http';
import {HaStatementClass, ListPemanenClass} from '../production-app.class';
import {cleanOutlineIcon, fileAddIcon} from '@progress/kendo-svg-icons';


@Component({
  selector: 'app-daily-panen-tbs-form',
  standalone: false,
  template: `
    <app-dialog-modal-app [dialog]="showDialogModal" [showDialog]="showDialogModal.show"
                          (actionDialog)="CloseModalDialog($event)"></app-dialog-modal-app>

    <section id="input-daily-panen" [formGroup]="myProdService.frmDailyPanen" class="mt-5">
      <div class=" w-full border-1 border-gray-600 rounded-xs p-5 bg-gray-800 relative">
        <div class="grid grid-cols-8 gap-4">
          <div class="col-span-4">
            <div class="w-full border-1 border-gray-600 rounded-xs p-5 bg-gray-700 relative sh-icon">
              <div class="grid grid-cols-2 gap-4">
                <div class="">
                  <span class="ft-inter-14 text-orange-500 sh-text">
                    Company
                  </span>
                  <div
                    class="w-full border-1 border-gray-500 text-green-500 bg-gray-600 k-rounded-xs pl-1 sh-text sh-box">
                    <span class="fquicksand-500">{{ company.comp_name }}</span>
                  </div>
                  <div class="w-full mt-3">
                    <span class="ft-inter-14 text-orange-500 sh-text">Estate</span>
                    <kendo-combobox [data]="company.estate" formControlName="comp_est"
                                    [valuePrimitive]="true"
                                    valueField="value"
                                    textField="label"
                                    class="w-full fquicksand-500 sh-text sh-icon" [style]="{color: '#4CAF50'}">
                    </kendo-combobox>
                  </div>
                  <div class="w-full mt-3">
                    <span class="ft-inter-14 text-orange-500 sh-text">Divisi</span>
                    <kendo-combobox [data]="company.estate[myProdService.defCompany.indexEst].divisi"
                                    formControlName="divisi"
                                    [valuePrimitive]="true"
                                    valueField="value"
                                    textField="label"
                                    (valueChange)="InputValueChange($event, 'divisi')"
                                    class="w-full fquicksand-500 sh-icon" [style]="{color: '#4CAF50'}">
                    </kendo-combobox>
                  </div>
                </div>
                <div class="">
                  <div>
                    <span class="ft-inter-14  sh-text" [style]="{color: 'orange'}">Asisten</span>
                    <kendo-autocomplete class="w-full fquicksand-500 sh-text sh-icon" [style]="{color: '#4CAF50'}"
                                        [data]="company.estate[myProdService.defCompany.indexEst].divisi[myProdService.defCompany.indexDiv].astn"
                                        formControlName="astn">
                    </kendo-autocomplete>
                  </div>
                  <div class="mt-3">
                    <span class="ft-inter-14  sh-text" [style]="{color: 'orange'}">Mandor Panen</span>
                    <kendo-autocomplete class="w-full fquicksand-500 sh-text sh-icon" [style]="{color: '#4CAF50'}"
                                        [data]="company.estate[myProdService.defCompany.indexEst].divisi[myProdService.defCompany.indexDiv].mdr_pn"
                                        formControlName="mdr_pn">
                    </kendo-autocomplete>
                  </div>
                  <div class="mt-3">
                    <span class="ft-inter-14  sh-text" [style]="{color: 'orange'}">Krani Panen</span>
                    <kendo-autocomplete class="w-full fquicksand-500 sh-text sh-icon" [style]="{color: '#4CAF50'}" (valueChange)="InputValueChange($event, 'divisi')"
                                        [data]="company.estate[myProdService.defCompany.indexEst].divisi[myProdService.defCompany.indexDiv].krni_pn"
                                        formControlName="krni_pn">
                    </kendo-autocomplete>
                  </div>
              </div>
            </div>
          </div>
        </div>


        <div class="col-span-4">
          <div class="w-full border-1 border-gray-600 rounded-xs p-5 bg-gray-700 relative sh-icon">
            <div class="text-center">
              <span class="ft-inter-16 text-orange-500 sh-text">Tanggal Panen&nbsp;&nbsp;</span>
              <kendo-datepicker formControlName="tgl_pn" [format]="'dd MMM yyyy'"
                                [disabledDates]="myProdService.currDate.disableDate"
                                (valueChange)="InputValueChange($event, 'tgl_pn')"
                                class="ft-inter-14 sh-text sh-icon" [style]="{color: '#ff6900', 'width': '180px'}">
              </kendo-datepicker>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="mt-3">
                <div class="fquicksand-400  sh-text text-sm text-left" [style]="{color: 'orange'}">Id Blok</div>
                <div class="col-span-2">
                  <kendo-autocomplete [data]="listHaStatement.ha_stmnt"
                                      class="fmontserrat-300 sh-icon"
                                      formControlName="id_blok"
                                      [kendoDropDownFilter]=filterSettings
                                      (valueChange)="InputValueChange($event, 'id-blok')"
                                      placeholder="id blok"
                                      valueField="id_blok">
                  </kendo-autocomplete>
                </div>
              </div>
              <div class="mt-3">
                <div class="fquicksand-400  sh-text text-sm" [style]="{color: 'orange'}">No Blok</div>
                <input type="text" formControlName="blok" kendoTextBox class="fmontserrat-300 sh-icon"
                       placeholder="block">
              </div>
              <div>
                <div class="fquicksand-400  sh-text text-sm text-left" [style]="{color: 'orange'}">Id pemanen</div>
                <kendo-autocomplete [data]="listPemanen"
                                    class="fmontserrat-300 sh-icon"
                                    formControlName="nm_id"
                                    [kendoDropDownFilter]=filterSettings
                                    (blur)="onBlur('nm_id')"
                                    placeholder="id pemanen"
                                    valueField="nm_id">
                </kendo-autocomplete>
              </div>
              <div>
                <div class="fquicksand-400  sh-text text-sm text-left" [style]="{color: 'orange'}">Nama Pemanen</div>
                <kendo-autocomplete [data]="listPemanen"
                                    class="fmontserrat-300 sh-icon"
                                    formControlName="nm_pn"
                                    [kendoDropDownFilter]=filterSettings
                                    (blur)="onBlur('nm_pn')"
                                    placeholder="nama pemanen"
                                    valueField="nama">
                </kendo-autocomplete>
              </div>
              <kendo-floatinglabel text="Jumlah Janjang" class="fmontserrat-300"
                                   [labelCssStyle]="{ color: 'orange' }">
                <kendo-numerictextbox format="#,### Jjg" formControlName="jml_jjg" class="fmontserrat-300 sh-icon"
                                      (valueChange)="InputValueChange($event, 'jml_jjg')"></kendo-numerictextbox>
              </kendo-floatinglabel>
              <kendo-floatinglabel text="Berat Rata Janjang" class="fmontserrat-300"
                                   [labelCssStyle]="{ color: 'orange' }">
                <kendo-numerictextbox format="#,###.0 Kg" formControlName="bjr" class="fmontserrat-300 sh-icon"
                                      (valueChange)="InputValueChange($event, 'bjr')"></kendo-numerictextbox>
              </kendo-floatinglabel>
              <div class="text-center text-4xl fmontserrat-500 w-full mt-3 text-amber-600 sh-text">
                {{ myProdService.frmDailyPanen.get('kg_brt')?.value | number: '1.0-0' }} Kg
              </div>
              <div class="text-center">
                <div class="">
                  <button kendoButton [themeColor]="'warning'" (click)="MyButtonAction('clear', 'clear')"
                          class="btn-add-panen sh-icon"
                          [svgIcon]="clean">Clear
                  </button>

                </div>
                <div class="mt-2">
                  <button kendoButton class="btn-add-panen sh-icon" themeColor="primary" (click)="AddDailyPanen()"
                          [svgIcon]="fileAdd" [disabled]="myProdService.frmDailyPanen.invalid">
                    <span class="sh-icon sh-text  text-white">&nbsp;&nbsp;Add or Update Daily Panen</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      </div>
    </section>
  `,
  styles: ``,
  // providers: [ProductionService]
})
export class DailyPanenTbsForm {
  @Input() company: CompanyClass = new CompanyClass();
  @Output() valueChange = new EventEmitter<any>();
  public dialogMsg: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  public listHaStatement: HaStatementClass = new HaStatementClass();
  public listPemanen: ListPemanenClass[] = [];
  public clean = cleanOutlineIcon;
  public fileAdd = fileAddIcon;

  constructor(
    public myProdService: ProductionService,
    private http: HttpClient
  ) {
    myProdService.frmDailyPanen = myProdService.ResetDailyPanenForm(this.company);
    this.RefreshInputData();
  }

  public filterSettings: DropDownFilterSettings = {
    caseSensitive: false,
    operator: "contains",
  };

  private RefreshInputData() {
    /**
     * Get Ha Statement
     */
    this.myProdService.GetListHaStatement().subscribe({
      next: (data: HaStatementClass[]) => {
        if (data.length === 0) {
          this.listHaStatement = new HaStatementClass();
        } else {
          this.listHaStatement = data[0];
        }
        // console.log('listHaStatement', this.listHaStatement);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        // console.log('complete');
      }
    });
    /**
     * Get Data Pemanen
     */
    console.log('company Id', this.myProdService.defCompany.id);
    this.myProdService.GetPemanen({
      collectionName: "lsk-data-pemanen",
      filter: {id: this.myProdService.defCompany.id}
    }).subscribe({
      next: (data: ListPemanenClass[]) => {
        this.listPemanen = data.slice();
        // console.log('listPemanen', this.listPemanen);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        // console.log('complete');
      }
    });
  }

  public InputValueChange(event: any, options: 'estate' | 'divisi' | 'tgl_pn' | 'id-blok' |  'id-pemanen' | 'jml_jjg' | 'bjr') {
    switch (options) {
      case 'estate':
        break;
      case 'divisi':
        console.log('divisi', event);
        let _indexDiv = this.company.estate[this.myProdService.defCompany.indexEst].divisi.findIndex(x => x.value === event);
        this.myProdService.defCompany.indexDiv = _indexDiv;
        this.myProdService.defCompany.SetId(this.company);
        // console.log('event', event, this.myProdService.defCompany);
        this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.company, undefined);
        this.RefreshInputData();
        let options_divisi = {
          id: "form-daily-panen",
          indexDiv: _indexDiv,
        }
        this.valueChange.emit(options_divisi);
        break;
      case 'tgl_pn':
        let options_tgl_pn = {
          id: "daily-panen-form-tgl_pn",
          tgl_pn: event,
          from: 'tgl_pn'
        }
        this.myProdService.currDate = new CurrDateClass(event);
        console.log('myProdService.currDate', this.myProdService.currDate);
        this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.company);
        this.valueChange.emit(options_tgl_pn);
        break;
      case 'id-blok':
        this.myProdService.frmDailyPanen.get('id_blok')?.setValue(this.toTwoDigits(this.myProdService.frmDailyPanen.get('id_blok')?.value));
        let _id_blok = this.listHaStatement.ha_stmnt.findIndex(x => x.id_blok === this.myProdService.frmDailyPanen.get('id_blok')?.value);
        //console.log('id_blok', this.frmDailyPanen.get('id_blok')?.value, _id_blok);
        if (_id_blok === -1) {
          this.dialogMsg = new DialogTypeClass(
            "warning",
            ['Id Blok tidak di ketemukan', 'silahkan input Ha Statement data kembali'],
            true
          )
          this.myProdService.frmDailyPanen.get('blok')?.setValue(null);
        } else {
          this.myProdService.frmDailyPanen.get('blok')?.setValue(this.listHaStatement.ha_stmnt[_id_blok].blok);
        }
        break;
      case 'id-pemanen':
        break;
      case 'jml_jjg':
        this.myProdService.frmDailyPanen.get('kg_brt')?.setValue(this.myProdService.frmDailyPanen.get('jml_jjg')?.value * this.myProdService.frmDailyPanen.get('bjr')?.value);
        break
      case 'bjr':
        this.myProdService.frmDailyPanen.get('kg_brt')?.setValue(this.myProdService.frmDailyPanen.get('jml_jjg')?.value * this.myProdService.frmDailyPanen.get('bjr')?.value);
        break;
    }

  }

  public MyButtonAction(event: any, options: 'save' | 'clear' | 'delete' | 'submit' | 'edit') {
    console.log('event', event, options);
    switch (options) {
      case 'save':
        break;
      case 'clear':
        console.log('clear', this.myProdService.frmDailyPanen.value);
        console.log('currDate', this.myProdService.currDate);
        this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.company);
        // this.RefreshInputData();
        break;
      case "edit":

        break;
    }
  }


  public AddDailyPanen() {
    let param = {
      collectionName: "lsk-daily-panen",
      document: this.myProdService.frmDailyPanen.value,
      filter: {_id: this.myProdService.frmDailyPanen.get('_id')?.value}
    }
    let _emit = {
      id: "edit-delete-update-daily-panen",
      tgl_pn: this.myProdService.frmDailyPanen.get('tgl_pn')?.value,
      status: 'new-data'
    }

    /**
     * Insert New Data
     */
    console.log('param', param);
    console.log('myProdService.frmDailyPanen.value', this.myProdService.frmDailyPanen.value);
    console.log('myCurrDate', this.myProdService.currDate);
    // const tglPickerDate = this.myProdService.frmDailyPanen.get('tgl_pn')?.value as Date;
    // const tglStr = tglPickerDate.getFullYear() + '-' +
    //   ('0' + (tglPickerDate.getMonth() + 1)).slice(-2) + '-' +
    //   ('0' + tglPickerDate.getDate()).slice(-2);
    // param.document.tgl_pn = new Date(param.document.tgl_pn_str).setHours(new Date().getHours());
    // param.document.tgl_pn_str = tglStr;

    if(param.document._id === null) {
      delete param.document._id;
      this.http.put('/myApp/insert-one', param, {}).subscribe({
        next: (data: any) => {
        }, error: (error: any) => {
          console.log('==============================', error);
        }, complete: () => {
          console.log('complete INSERT NEW DATA');
          this.myProdService.isLoading = false;
          this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.company);
          //console.log('frmDailyPanen', this.frmDailyPanen.value);
          this.valueChange.emit(_emit);
        }
      })
    } else {
      _emit.status = 'update-data';
      // param.document.tgl_pn = this.myProdService.currDate.dateToStr;
      // this.myProdService.frmDailyPanen.get('tgl_pn')?.patchValue(this.myProdService.currDate.dateToStr);
      this.http.put('/myApp/update-one', param, {}).subscribe({
        next: (data: any) => {
          // console.log('Update Daily Panen', data);
        }, error: (error: any) => {
          console.log('==============================', error);
        }, complete: () => {
          // console.log('complete');
          this.myProdService.isLoading = false;
          this.myProdService.frmDailyPanen = this.myProdService.ResetDailyPanenForm(this.company);
          this.valueChange.emit(_emit);
        }
      })
    }
  }




  public onBlur(fieldName: string): void {
    // console.log('onBlur', fieldName);
    const control = this.myProdService.frmDailyPanen.get(fieldName);
    if (control) {
      // console.log(`Input field '${fieldName}' lost focus. Current value:`, control.value);
      switch (fieldName) {
        case 'nm_id':
          // console.log('nm_id ================', this.myProdService.frmDailyPanen.get('nm_id')?.value);
          let _index_nm_pn = this.listPemanen.findIndex(value => value.nm_id === this.myProdService.frmDailyPanen.get('nm_id')?.value);
          // console.log('_index_nm_pn', _index_nm_pn);
          // console.log('listPemanen', this.listPemanen);
          if (_index_nm_pn !== -1) {
            this.myProdService.frmDailyPanen.get('nm_pn')?.setValue(this.listPemanen[_index_nm_pn].nama);
          }
          break;
        case 'nm_pn':
          // console.log('nama +++++++++++++', this.myProdService.frmDailyPanen.get('nm_pn')?.value);
          let _index_nama = this.listPemanen.findIndex(value => value.nama === this.myProdService.frmDailyPanen.get('nm_pn')?.value);
          // console.log('_index_nama', _index_nama);
          // console.log('listPemanen', this.listPemanen);
          if (_index_nama !== -1) {
            this.myProdService.frmDailyPanen.get('nm_id')?.setValue(this.listPemanen[_index_nama].nm_id);
          }
          break;
      }
    }
  }






  public CloseModalDialog(event: any) {
    //console.log('event', event);
    this.showDialogModal.type = false;
    switch (event) {
      case 'delete':
        // this.DeleteData(this.frmPemanen.get('_id')?.value);
        //console.log('delete');
        break;
      case 'cancel':
        //console.log('cancel');
        break;
    }
    this.dialogMsg.show = false;
  }

  private toTwoDigits(input: string | number): string {
    const str = input.toString();
    return str.length === 1 ? '0' + str : str;
  }
}
