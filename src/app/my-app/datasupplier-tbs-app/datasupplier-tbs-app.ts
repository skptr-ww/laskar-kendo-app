import {Component} from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MyButtonClass} from '../../my-app.class';
import {checkIcon, trashIcon, xIcon} from '@progress/kendo-svg-icons';
import {DialogTypeClass} from '../dialog-modal-app';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-datasupplier-tbs-app',
  standalone: false,
  templateUrl: './datasupplier-tbs-app.html',
  styleUrl: './datasupplier-tbs-app.css',
})
export class DatasupplierTbsApp {
  frmSupplier: FormGroup = new FormGroup({});
  myButton: MyButtonClass;
  protected readonly trashIcon = trashIcon;
  protected readonly xIcon = xIcon;
  protected readonly checkIcon = checkIcon;
  listSupplier: listSupplierClass[] = [];
  selectedKeys: string[] = [];
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  isUpdateMode: boolean = false;
  gridLoading: boolean = false;


  constructor(
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    // Initialize the reactive from the SupplierClass model
    this.myButton = new MyButtonClass();
    this.frmSupplier = this.createForm(new SupplierClass());
    this.frmSupplier.get('type')?.setValue('Tbs');
    this.RefreshListSupplier();

  }

  InputValueChange(event: any, options: 'type' | 'supplier') {
    switch (options) {
      case 'type':
        console.log('Type changed', this.frmSupplier.get('type')?.value);
        break;
      case 'supplier':
        console.log('Supplier changed', event);
        break;

    }
  }

  RefreshListSupplier() {
    this.http.get('/myCrude/list-data-pihak-tiga/' + this.myAppService.databases.data_phk_3).subscribe({
      next: (value: any) => {
        console.log('List Supplier TBS', value);
        if (value.length === 0) {
          this.listSupplier = [];
        } else {
          this.listSupplier = value;
        }
      }, error: error => {

      }, complete: () => {
        console.log('Complete fetch list supplier tbs');
        setTimeout(() => {
          this.myAppService.isLoading = false;
        });
      }
    })
  }

  onSelectionChange(event: any) {
    console.log('Selected Grid Supplier TBS', event.selectedRows[0].dataItem);
    const selectedData: listSupplierClass = event.selectedRows[0].dataItem;
    console.log('Selected Grid Supplier TBS', selectedData);
    this.gridLoading = true;
    this.http.post('/myApp/find-by-query', {
      collectionName: this.myAppService.databases.data_phk_3,
      query: {_id: selectedData._id}
    }).subscribe({
      next: (value: any) => {
        let data: SupplierClass = value;
        console.log('Data Supplier TBS found', data);
        this.frmSupplier = this.createForm(data);
        console.log('Form Supplier TBS', this.frmSupplier.value);
        this.myButton.SetUpdate();
        this.gridLoading = false;

      }
    })
  }

  MyButtonAction(action: 'save' | 'update' | 'clear' | 'delete') {
    this.myAppService.isLoading = true;
    let param = {
      collectionName: this.myAppService.databases.data_phk_3,
      filter: {_id: undefined},
      document: this.frmSupplier.value
    }
    switch (action) {
      case 'save':

        if (this.myButton.save.text === 'Save') {
          // Save New Data
          console.log('Save New Data', this.frmSupplier.value);
          this.myAppService.SaveData(param).subscribe({
            next: (value: any) => {
              console.log('Save data success', value);
              this.myAppService.toastMsg.SetValue('success', ['Data Supplier TBS berhasil disimpan', 'Have a nice day'], 2000, true);
              this.RefreshListSupplier()
            }, error: error => {
              console.error('Error saving data', error);
              this.myAppService.toastMsg.SetValue('error', ['Terjadi kesalahan', 'mohon periksa'], 2000, true);
              this.myAppService.isLoading = false;
            }, complete: () => {
              console.log('Save data completed');
              this.createForm(new SupplierClass());
              this.myAppService.isLoading = false;
              this.createForm(new SupplierClass());
              this.myButton = new MyButtonClass();
            }
          })
        } else {
          // Update data
          console.log('Update Data', this.frmSupplier.value);
        }
        break;
      case 'update':
        param.filter._id =  this.frmSupplier.get('_id')?.value;
        this.http.put('/myApp/update-one', param).subscribe({
          next: (value: any) => {
            console.log('Update data success', value);
            this.myAppService.toastMsg.SetValue('info', ['Data Supplier TBS berhasil di Update', 'Have a nice day'], 2000, true);
          }
        })
        break;
      case 'clear':
        this.myAppService.isLoading = false;
        this.frmSupplier = this.createForm(new SupplierClass());
        this.myButton = new MyButtonClass();
        this.selectedKeys = [];
        break;
        case 'delete':
          console.log('Delete Data', this.frmSupplier.value);
          this.showDialogModal = new DialogTypeClass('delete', ['Are You Sure .....', 'Delete record, data will be lost forever'], true);
          break;
    }
    this.myAppService.isLoading = false;

  }

  CloseModalDialog(event: any) {
    this.showDialogModal.type = false;
    this.myAppService.IsLoading("on");
    switch (event) {
      case 'submit':
        console.log('Delete Data =======')
        let param = this.myAppService.databases.data_phk_3 + '/' + this.frmSupplier.get('_id')?.value
        this.http.delete('/myApp/delete-one/' + param).subscribe({
          next: (value: any) => {
            console.log('Delete data response', value);
            this.myButton = new MyButtonClass();
            this.frmSupplier = this.createForm(new SupplierClass());
            this.RefreshListSupplier();
            this.myAppService.toastMsg.SetValue('success', ['Delete record done', 'data no longer exist'], 2000, true);
            this.showDialogModal = new DialogTypeClass('delete', ['Hello'], false);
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
          break;
    }
  }

  private createForm(model: SupplierClass): FormGroup {
    return this.fb.group({
      _id: [model._id],
      id: [model.id, Validators.required],
      type: [model.type, Validators.required],
      name: [model.name, Validators.required],
      address: [model.address],
      phone: [model.phone, [Validators.required, Validators.pattern(/^[0-9]*$/)]],
      email: [model.email, [Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      contact_person: [model.contact_person],
      npwp: [model.npwp],
      isCompany: [model.isCompany],
      bank_account: this.createBankAccountGroup(model.bank_account)
    });
  }

  private createBankAccountGroup(model?: BankAccountClass): FormGroup {
    const m = model ?? new BankAccountClass();
    return this.fb.group({
      bank_name: [m.bank_name],
      bank_account_number: [m.bank_account_number],
      cabang: [m.cabang]
    });
  }

}

class BankAccountClass {
  bank_name: string;
  bank_account_number: string;
  cabang: string;

  constructor() {
    this.bank_name = '';
    this.bank_account_number = '';
    this.cabang = '';
  }
}

class SupplierClass {
  _id: string | undefined;
  id: string;
  type: 'Tbs' | 'Cpo';
  name: string;
  address: string;
  phone: string;
  email: string;
  contact_person: string;
  npwp: string;
  isCompany: boolean;
  bank_account: BankAccountClass;

  constructor() {
    this._id = undefined;
    this.id = '';
    this.type = 'Tbs';
    this.name = '';
    this.address = '';
    this.phone = '';
    this.email = '';
    this.contact_person = '';
    this.npwp = '';
    this.isCompany = false;
    this.bank_account = new BankAccountClass();
  }
}

class listSupplierClass {
  _id: string;
  id: string;
  name: string;
  type: string

  constructor() {
    this._id = '';
    this.id = '';
    this.name = '';
    this.type = '';
  }
}
