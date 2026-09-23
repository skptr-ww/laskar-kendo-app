import { Component } from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {COMPANY_SELECTED} from '../../../assets/options';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MyButtonClass, PopUpMessageClass} from '../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {DialogTypeClass} from '../dialog-modal-app';

@Component({
  selector: 'app-my-data-pemanen-app',
  standalone: false,
  templateUrl: './my-data-pemanen-app.html',
  styleUrl: './my-data-pemanen-app.css',
})
export class MyDataPemanenApp {
  public indexEst: number = COMPANY_SELECTED.indexEst;
  public indexDiv: number = COMPANY_SELECTED.indexDiv;
  public header: string = 'Data Pemanen';
  public frmPemanen: FormGroup;
  public myButton : MyButtonClass = new MyButtonClass();
  // public showModalMsg: boolean = false;
  public listPemanen: any = [];
  public isLoadingGrid: boolean = false;
  public selectedTableIndex: number[] = [];
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public myAppService: MyAppService
  ) {
    myAppService.isLoading = false;
    this.indexEst = myAppService.defCompany.indexEst;
    this.indexDiv = myAppService.defCompany.indexDiv;
    this.frmPemanen = this.ResetFormPemanen(undefined);
    this.RefreshPemanen()

  }

  private RefreshPemanen() {
    this.myAppService.isLoading = true;
    let param = {
      collectionName: 'lsk-data-pemanen',
      filter: {
        id: this.frmPemanen.get('id')?.value
      }
    }
    this.http.post('/myCrude/get-pemanen', param, {}).subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          this.listPemanen = data.slice();
          setTimeout(() => {
            this.myAppService.isLoading = false;
          }, 200)
        } else {
          this.listPemanen = [];
          setTimeout(() => {
            this.myAppService.isLoading = false;
          }, 200)
        }
      }
    })
  }

  public InputValueChange(event: any, options: 'estate' | 'divisi' | 'table') {
    switch (options) {
      case 'estate':
        break;
      case 'divisi':
        this.indexDiv = this.myAppService.company.estate[this.indexEst].divisi.findIndex(x => x.value === event);
        this.frmPemanen = this.ResetFormPemanen()
        this.RefreshPemanen();
        break;
      case 'table':
        let dataSlected = event.selectedRows[0].dataItem
        // Get Data Pemanen
        // this.myAppService.isLoading = true;
        this.isLoadingGrid = true;
        this.http.post('/myApp/find-by-query', {
          collectionName: 'lsk-data-pemanen',
          query: {_id: dataSlected._id}
        }, {}).subscribe({
          next: (value: any) => {
            this.frmPemanen = this.ResetFormPemanen(value);
            this.myButton.SetUpdate();
            // this.frmPemanen = this.ResetFormPemanen(value[0]);
          },
          error: error => {
            console.log(error);
            this.myAppService.isLoading = false;
          },
          complete: () => {
            // this.myAppService.isLoading = false;
            this.isLoadingGrid = false;
            this.myButton.SetUpdate();
          }
        })

        break;
    }
  }

  public OnClickButton(options: 'save' | 'clear' | 'delete' | 'dialogMsg') {
    switch (options) {
      case 'save':
        if (this.myButton.save.text === 'Save') {
          this.SaveData();
        } else {
          // Update One
          this.UpdateData()
        }
        break;
      case 'clear':
        this.myAppService.isLoading = true;
        this.myButton = new MyButtonClass();
        this.frmPemanen = this.ResetFormPemanen();
        this.selectedTableIndex = [];
        setTimeout(() => {
          this.myAppService.isLoading = false;
        }, 500)
        break;
      case 'delete':
        this.showDialogModal = new DialogTypeClass('delete', ['Are You Sure .....', 'Delete record, data will be lost forever'], true);

        break;
    }
  }

  private SaveData() {
    this.myAppService.isLoading = true;
    this.http.put('/myApp/insert-one', {
      collectionName: 'lsk-data-pemanen',
      document: this.frmPemanen.value
    }, {}).subscribe({
      next: (value: any) => {
        this.RefreshPemanen();
        this.myAppService.toastMsg.SetValue('success', ['Success', 'Data Pemanen berhasil disimpan'], 1000, true)
        setTimeout(
          () => {
            this.myAppService.toastMsg = new PopUpMessageClass();
          }, 1500
        );
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.myAppService.isLoading = false;
        this.frmPemanen = this.ResetFormPemanen();
        this.myButton = new MyButtonClass()
      }
    })
  }

  private UpdateData() {
    this.myAppService.isLoading = true;
    this.http.put('/myApp/update-one', {
      collectionName: 'lsk-data-pemanen',
      document: this.frmPemanen.value,
      filter: {_id: this.frmPemanen.get('_id')?.value}
    }, {}).subscribe({
      next: (value: any) => {
        this.RefreshPemanen();
        this.myAppService.toastMsg.SetValue('success', ['Success', 'Data Pemanen berhasil diupdate'], 1000, true)
        setTimeout(
          () => {
            this.myAppService.toastMsg = new PopUpMessageClass();
          }, 1500
        );
      },
      error: error => {
        this.myAppService.isLoading = false;
        this.myAppService.toastMsg.SetValue('error', ['Error', 'Data Pemanen gagal diupdate'], 1000, true)
        setTimeout(
          () => {
            this.myAppService.toastMsg = new PopUpMessageClass();
          }, 1500
        );
      },
      complete: () => {
        this.myAppService.isLoading = false;
      }
    })
  }

  private DeleteData(_id: any) {
    this.myAppService.isLoading = true;
    this.http.delete('/myApp/delete-one/lsk-data-pemanen/' + this.frmPemanen.get('_id')?.value)
      .subscribe({
        next: (value: any) => {
          this.RefreshPemanen();
          this.selectedTableIndex = [];
        },
        error: error => {
        },
        complete: () => {
          this.myAppService.isLoading = false;
          this.frmPemanen = this.ResetFormPemanen();
          this.myButton = new MyButtonClass();
          this.selectedTableIndex = []
          this.myAppService.toastMsg.SetValue('success', ['Delete record done', 'data no longer exist'], 1000, true)
          setTimeout(
            () => {
              this.myAppService.toastMsg = new PopUpMessageClass();
            }, 1500
          );
        }
      })
  }

  CloseModalDialog(event: any) {
    this.showDialogModal.type = false;
    switch (event) {
      case 'submit':
        this.DeleteData(this.frmPemanen.get('_id')?.value);
        break;
        case 'cancel':
          break;
    }

  }


  //ResetFormPemanen
  private ResetFormPemanen(data?: any): FormGroup {
    let id = this.myAppService.company.comp_id + this.myAppService.company.estate[this.indexEst].value + this.myAppService.company.estate[this.indexEst].divisi[this.indexDiv].value;
    return this.fb.group({
      _id: [data === undefined ? null : data._id],
      id: [data === undefined ? id : data.id, Validators.required],
      nm_id: [data === undefined ? null : data.nm_id, Validators.required],
      comp_id: [data === undefined ? this.myAppService.company.comp_id : data.comp_id],
      comp_est: [data === undefined ? this.myAppService.company.estate[this.indexEst].value : data.comp_est],
      divisi: [data === undefined ? this.myAppService.company.estate[this.indexEst].divisi[this.indexDiv].value : data.divisi, Validators.required],
      first_name: [data === undefined ? null : data.first_name, Validators.required],
      last_name: [data === undefined ? null : data.last_name],
      tgl_lahir: [data === undefined ? new Date() : new Date(data.tgl_lahir), Validators.required],
      no_hp: [data === undefined ? null : data.no_hp],
      no_ktp: [data === undefined ? null : data.no_ktp],
      almt: [data === undefined ? null : data.almt],
      nm_istri: [data === undefined ? null : data.nm_istri],
      jml_ank: [data === undefined ? 0 : data.jml_ank],
      status: [data === undefined ? true : data.status],
      note: [data === undefined ? null : data.note],
    })
  }

}
