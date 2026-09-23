import {Component, OnInit, OnChanges, SimpleChanges} from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { MyAppService } from '../../../my-app.service';
import { MyProdPksService } from '../my-prod-pks.service';
import {CurrDateClass, MyButtonClass} from '../../../my-app.class';
import {checkIcon, plusIcon, trashIcon, xIcon} from '@progress/kendo-svg-icons';
import {HttpClient} from '@angular/common/http';
import {DialogTypeClass} from '../../dialog-modal-app';

@Component({
  selector: 'app-main-update-produksi-pks',
  standalone: false,
  templateUrl: './main-update-produksi-pks.html',
  styleUrl: './main-update-produksi-pks.css',
})
export class MainUpdateProduksiPks implements OnInit, OnChanges{
  form: FormGroup;
  icon = {
    plus: plusIcon,
    save: checkIcon,
    clear: xIcon,
    delete: trashIcon
  }
  public myButton: MyButtonClass = new MyButtonClass();
  public isExpanded1 = true;
  public isExpanded2 = true;
  isRefresh: boolean = false;
  currDate: CurrDateClass = new CurrDateClass(new Date());
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  constructor(
    public myAppService: MyAppService,
    public myProdPksService: MyProdPksService,
  ) {
    myAppService.isLoading = false;
    this.form = this.myProdPksService.ResetFormProdPksOlah();
    this.myProdPksService.frmProdPksOlah.get('id')?.setValue(this.currDate.strDate);
    console.log('currDate: ', this.currDate.date);
  }

  ngOnInit(): void {
    this.currDate = new CurrDateClass(new Date());
    this.GetProduksi();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      console.log('currDate berubah');
     this.GetProduksi();
    }
  }

  private GetProduksi() {
    this.myAppService.isLoading = true;
    this.myProdPksService.getProduksi.subscribe({
      next: (value: any) => {
        console.log('value: ', value);
        if(value.length > 0) {
          this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah(value[0]);
          this.currDate = new CurrDateClass(new Date(this.myProdPksService.frmProdPksOlah.get('tgl')?.value));
          // this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
          this.myProdPksService.frmProdPksOlah.get('tgl_str')?.setValue(this.currDate.dateToStr);
          console.log('frmPksOlah: ', this.myProdPksService.frmProdPksOlah.value);
          this.myButton.SetUpdate();
        } else {
          this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
          this.myProdPksService.frmProdPksOlah.get('id')?.setValue(this.currDate.strDate);
          this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
          this.myProdPksService.frmProdPksOlah.get('tgl_str')?.setValue(this.currDate.dateToStr);
          this.myButton = new MyButtonClass();
        }
      },
      error: error => {
        console.log('error: ', error);
        this.myAppService.isLoading = false;
      },
      complete: () => {
        this.myAppService.isLoading = false;
      }
    })
  }

  InputValueChange(event: any, options: 'monthly' | 'ass-proses' | 'update') {
    console.log('event: ', event, 'options: ', options);
    switch (options) {
      case 'monthly':
        this.currDate = new CurrDateClass(this.currDate.date);
        this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
        this.myProdPksService.frmProdPksOlah.get('id')?.setValue(this.currDate.strDate);
        this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
        this.myProdPksService.frmProdPksOlah.get('tgl_str')?.setValue(this.currDate.dateToStr);
        this.GetProduksi();
        break;
      case 'ass-proses':
        break;
        case 'update':
          console.log('update');
          console.log('item: ', event);
          this.currDate = new CurrDateClass(new Date(event.tgl_str));
          this.myButton.SetUpdate();
          break;
    }
  }



  get prosesFormArray(): FormArray {
    return this.form.get('proses') as FormArray;
  }

  get storageFormArray(): FormArray {
    return this.form.get('cpo.storage') as FormArray;
  }

  addProses(): void {
    console.log('prosesssss length', this.prosesFormArray.controls.length);
    this.myProdPksService.AddProsesForm();
  }

  removeProses(index: number): void {
    this.myProdPksService.RemoveProsesForm(index);
  }

  addStorage(): void {
    this.myProdPksService.AddStorageForm();
  }

  removeStorage(index: number): void {
    this.myProdPksService.RemoveStorageForm(index);
  }

  CloseModalDialog(event: any) {
    this.showDialogModal.type = false;
    this.myAppService.IsLoading("on");
    switch (event) {
      case 'submit':
        console.log('Delete Data =======')
        this.myProdPksService.DeleteDataPksOlah().subscribe({
          next: (value: any) => {
            console.log('Delete data response', value);
            this.myAppService.toastMsg.SetValue('success', ['Delete record done', 'data no longer exist'], 2000, true);
            this.showDialogModal = new DialogTypeClass('delete', ['Hello'], false);
            this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
            this.myButton = new MyButtonClass();
            this.GetProduksi();
            this.myButton = new MyButtonClass();
            this.isRefresh = true;
          }, error: error => {
            console.error('Error delete data', error);
            this.myAppService.toastMsg.SetValue('error', ['Data TBS gagal di hapus', 'mohon cek kembali'], 2000, true);
            this.myAppService.isLoading = false;
          }, complete: () => {
            console.log('Delete data success');
            this.myAppService.isLoading = false;

          }
        })
        break;
      case 'cancel':
        console.log('Cancel Delete Data =======')
        this.myAppService.isLoading = false;
        break;
    }
  }

  private refreshListSummaryDataPksOlah() {
    let param = {
      collectionName: 'lsk-pks-olah',
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.myAppService.myUsers.nick_name
    }
    this.myProdPksService.RefreshSummarydataPksOlah(param)
  }

  MyButtonAction(options: 'save' | 'cancel' | 'delete' | 'cek') {
    switch (options) {
      case 'save':
        if(this.myButton.save.text === 'Save') {
          console.log('save', this.myProdPksService.frmProdPksOlah.value);
          // Insert One
          this.myAppService.isLoading = true;
          this.myProdPksService.SaveDataPksOlah().subscribe({
            next: (value: any) => {
              console.log('value', value);
              // this.GetProduksi();
              // this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
              // this.myButton = new MyButtonClass();
              this.myAppService.toastMsg.SetValue('success', ['Success', 'Data berhasil disimpan'], 1000, true)
              // setTimeout(
              //   () => {
              //     // this.myAppService.toastMsg = new PopUpMessageClass();
              //   }, 1500
              // );
            },
            error: error => {
              console.log('error', error);
              this.myAppService.isLoading = false;
              this.myAppService.toastMsg.SetValue('error', ['Error', 'Gagal menyimpan data'], 1000, true)
            },
            complete: () => {
              this.myAppService.isLoading = false;
              this.isRefresh = true;
              this.refreshListSummaryDataPksOlah()
              this.GetProduksi();
            }
          })
        } else {
          // Update One
          this.myAppService.isLoading = true;
          // let value = this.myProdPksService.frmProdPksOlah.value
          // value.tbs_sisa = this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.value;
          // value.cpo_rend = this.myProdPksService.frmProdPksOlah.get('cpo_rend')?.value;
          // value.pk.pk_rend = this.myProdPksService.frmProdPksOlah.get(['pk', 'pk_rend'])?.value;
          // this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.enable();
          // this.myProdPksService.frmProdPksOlah.get('cpo_rend')?.enable();
          // this.myProdPksService.frmProdPksOlah.get(['pk', 'pk_rend'])?.enable();
          console.log('Update Data', this.myProdPksService.frmProdPksOlah.value);
          // console.log('value Data', value);


          this.myProdPksService.UpdateDataPksOlah().subscribe({
            next: (value: any) => {
              console.log('Update Data', value);
              this.myAppService.toastMsg.SetValue('success', ['Success', 'Data berhasil di update'], 1000, true)
            },
            error: error => {
              console.log('error', error);
              this.myAppService.isLoading = false;
              this.myAppService.toastMsg.SetValue('error', ['Error', 'Gagal update data'], 1000, true)
            },
            complete: () => {
              this.myAppService.isLoading = false;
              this.isRefresh = true;
              this.refreshListSummaryDataPksOlah();
              // this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.disable();
              // this.myProdPksService.frmProdPksOlah.get('cpo_rend')?.disable();
              // disablethis.myProdPksService.frmProdPksOlah.get(['pk', 'pk_rend'])?.disable();
              // this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
              // this.myButton = new MyButtonClass();
            }
          })
          this.myAppService.isLoading = false;
        }
        break;
      case 'cancel':
        console.log('cancel');
        console.log('this.form.value', this.myProdPksService.frmProdPksOlah.value, this.myProdPksService.frmProdPksOlah.valid);
        this.myProdPksService.frmProdPksOlah = this.myProdPksService.ResetFormProdPksOlah();
        // this.currDate = new CurrDateClass(new Date());
        break;
      case 'delete':
        console.log('Delete Data', this.myProdPksService.frmProdPksOlah.value);
        this.showDialogModal = new DialogTypeClass('delete', ['Are You Sure .....', 'Delete record, data will be lost forever'], true);

        break;
      case 'cek':
        console.log('cek', this.myProdPksService.frmProdPksOlah.value);
        break;

    }
  }

  protected readonly Date = Date;
}
