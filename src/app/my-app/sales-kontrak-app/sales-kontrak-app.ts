import {Component} from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {SalesKontrakClass, SummarySales} from './sales-kontrak.class';
import {
  saveIcon,
  xIcon,
  trashIcon,
  checkIcon,
  pencilIcon,
} from '@progress/kendo-svg-icons';
import {CurrDateClass, MyButtonClass, OptionsProductClass, ValueSelectedClass} from '../../my-app.class';

import {terbilang} from './terbilang.util';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router'; // <-- import utility


@Component({
  selector: 'app-sales-kontrak-app',
  standalone: false,
  templateUrl: './sales-kontrak-app.html',
  styleUrls: ['./sales-kontrak-app.css', '../my-grid-style.css'],
})
export class SalesKontrakApp {
  headerTitle = 'Sales Kontrak';
  public currDate = new CurrDateClass(new Date())
  public form: FormGroup;
  public myButton: MyButtonClass;
  public terbilangTotal: string = '';  // <-- untuk tampilan terbilang
  public listSupplier: ValueSelectedClass[] = [];
  listKontrakSales: any[] = [];
  public selectedKeysGrid1: number[] = [];
  public prodList = [
    {text: 'CPO ( Crude Palm Oil )', value: 'Cpo'},
    {text: 'PK  ( Palm Kernel )', value: 'Pk'},
    // { text: 'PKO ( Palm Kernel Oil )', value: 'Pko' },
    // { text: 'Limbah', value: 'lbh' },
  ];
  public inExList = [
    {text: 'Include', value: 'in'},
    {text: 'Exclude', value: 'ex'},
  ];

  public nmSupp: any = ""

  public icon = {
    save: saveIcon,
    clear: xIcon,
    delete: trashIcon,
    check: checkIcon,
    pencil: pencilIcon,
  };
  public isLoadingGrid1: boolean = false;
  public optionsProduct: OptionsProductClass = new OptionsProductClass();
  public summKonSales = new SummarySales();

  constructor(
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    myAppService.isLoading = false;
    if(!myAppService.myUsers.admin)
      router.navigate(['/not-allowed']);
    this.myButton = new MyButtonClass();
    this.form = this.createForm();
    myAppService.GetSupplierByProduct(this.form.get('prod')?.value).subscribe({
      next: (data: any) => {
        // this.listSupplier = data.map((item: any) => ({
        //   text: item.nm_supp,
        //   value: item._id,
        // }));
        this.listSupplier = data.slice()
        console.log('List Supplier', this.listSupplier);

      },
      error: (error) => {
        console.error('Error fetching supplier:', error);
      },
      complete: () => {
        myAppService.OptionProduct.subscribe((data: any) => {
          this.optionsProduct = data;
          console.log('Options Product', this.optionsProduct);
          console.log('Supplier data fetched successfully');
          myAppService.isLoading = false;
          this.refreshListKontrakSales()
        })
      }
    });
  }

  private refreshListKontrakSales() {
    this.isLoadingGrid1 = true;
    let param = {
      collectionName: "lsk-kontrak-sales",
      year: this.currDate.year,
      month: this.currDate.month,
      user: this.myAppService.myUsers.nick_name
    }
    this.http.post('/myCrude/get-list-kontrak-sales', param, {}).subscribe({
      next: (data: any) => {
        console.log('Refresh List Kontrak Sales', data);
        if(data.length > 0) {
          this.listKontrakSales = data.slice();
          this.summKonSales = this.summKonSales.getSummary(this.listKontrakSales);
        } else {
          this.listKontrakSales = [];
          this.summKonSales = new SummarySales();
        }
      },
      error: (error: any) => {
        console.error('Error fetching data:', error);
      },
      complete: () => {
        this.isLoadingGrid1 = false;
      }

    })
  }

  public GetSuppNameValue(idSupp: any) {
    const index = this.listSupplier.findIndex(x => x.value === idSupp);
    return this.nmSupp = this.listSupplier[index].name
  }


  InputValueChange(event: any, options: 'prod' | 'supp' | 'harga' | 'table' | 'inEx' | 'tgl_kon' | 'no_kon') {
    let index;
    switch (options) {
      case 'prod':
        this.form.patchValue(
          {id: this.currDate.strDate + "-" + event}
        );
        break;
      case 'supp':
        index = this.listSupplier.findIndex(x => x.value === event);
        console.log('Input Value Change supp', event, index);
        this.form.patchValue({nm_supp: this.GetSuppNameValue(event)});
        break;
      case 'harga':
        break;
      case 'inEx':
        index = this.optionsProduct.inExList.findIndex(x => x.text === event);
        console.log('Input Value Change in_ex', event, index, this.optionsProduct.inExList[index].text);
        this.form.patchValue(
          {ppn_pr: this.optionsProduct.inExList[index].value}
        );
        // this.form.patchValue({ppn_rp: this.form.get('hrg')?.value * (this.optionsProduct.inExList[index].value / 100)});
        this.onPpnPrChange();
        console.log('Input Value Change ppn_pr', this.form.value);
        break;
      case 'tgl_kon':
        console.log('Input Value Change tgl_kon', event);
        this.currDate = new CurrDateClass(new Date(event));
        this.form = this.createForm();
        this.refreshListKontrakSales();
        console.log('Input Value Change tgl_kon', event, this.currDate);
        break;
      case 'no_kon':
        // cari nomerkontrak
        console.log('Input Value Change no_kon', event, this.form.get('no_kon')?.value);
        let param = {
          collectionName: 'lsk-kontrak-sales',
          query: {
            no_kon: this.form.get('no_kon')?.value
          }
        }
        this.myAppService.isLoading = true;
        this.myAppService.FindQuery(param).subscribe({
          next: (data: any) => {
            console.log('Input Value Change no_kon', data);
            if (data.length > 0) {
              this.myAppService.toastMsg.SetValue('warning', ['Warning', 'Data Kontrak sudah ada'], 2000, true);
              this.form = this.createForm(data[0]);
              this.myButton.SetUpdate();
            }
          },
          error: (error) => {
            console.error('Error fetching data:', error);
          },
          complete: () => {
            console.log('Supplier data fetched successfully');
            this.myAppService.isLoading = false;
          }
        })
        break;
      case 'table':
        let result = event.selectedRows[0].dataItem;
        this.myAppService.isLoading = true;
        let paramFind = {
          collectionName: 'lsk-kontrak-sales',
          query : {
            _id: result._id
          }
        }
        this.myAppService.FindByQuery(paramFind).subscribe({
          next: (data: any) => {
            console.log('Data Value Change table', data);
            result = {...data}
          },
          error: (error) => {
            console.error('Error fetching data:', error);
          },
          complete: () => {
            this.form = this.createForm(result);
            console.log('Result Value Change table', this.form.value);
            this.myButton.SetUpdate();
            this.myAppService.isLoading = false;
          }
        });


        break;
    }
  }

  MyButtonClick(options: "save" | "clear" | "delete" | "dialogMsg") {
    console.log('currDate', this.currDate);
    const id = this.currDate.strDate + "-" + this.form.get('prod')?.value;
    const tgl_kon = this.currDate.dateToStr;
    const terkirim = this.form.get('terkirim')?.value ?? 0;
    const jml = this.form.get('jml')?.value ?? 0;

    this.form.get('nm_supp')?.setValue(this.nmSupp);
    this.form.get('nm_supp')?.enable();
    this.form.patchValue(
      {
        sisa: terkirim - jml,
        id: id
      }
    );

    let param = {
      collectionName: 'lsk-kontrak-sales',
      document: this.form.value,
      filter: {}
    }
    param.document.tgl_kon = tgl_kon;
    this.myAppService.isLoading = true;
    switch (options) {
      case 'save':
        if (this.myButton.save.text === "Save") {
          // Save New Konrak
          console.log('Save Button Clicked', param);
          this.myAppService.SaveData(param).subscribe({
            next: (value: any) => {
              console.log('Save New Kontrak', value);
            },
            error: (error) => {
              console.error('Error saving data:', error);
            },
            complete: () => {
              this.myAppService.isLoading = false;
              this.myAppService.toastMsg.SetValue('success', ['Success', 'Data Kontrak Sales berhasil disimpan'], 1000, true)
              console.log('Save New Kontrak Complete');
              this.form = this.createForm();
              this.myButton = new MyButtonClass();
              this.refreshListKontrakSales();
            }
          })
        } else {
          //Update Kontrak
          let paramUpdate = {
            collectionName: 'lsk-kontrak-sales',
            document: this.form.value,
            filter: {
              _id: this.form.get('_id')?.value
            }
          }
          console.log('Update Button Clicked', paramUpdate);

          this.myAppService.UpdataData(paramUpdate).subscribe({
            next: (value: any) => {
              console.log('Update Kontrak', value);
            },
            error: (error) => {
              console.error('Error updating data:', error);
            },
            complete: () => {
              console.log('Update Kontrak Complete');
              this.myAppService.isLoading = false;
              this.refreshListKontrakSales();
            }
          })

        }
        break;
      case 'clear':
        this.myAppService.isLoading = false;
        this.form = this.createForm();
        this.myButton = new MyButtonClass();
        this.selectedKeysGrid1 = [];
        break;
      case 'delete':
        let paramDelete = {
          collectionName: 'lsk-kontrak-sales',
          _id: this.form.get('_id')?.value,
        }
        this.myAppService.isLoading = true;
        this.myAppService.DeleteData(paramDelete).subscribe({
          next: (value: any) => {
            console.log('Delete Kontrak', value);
            this.myAppService.toastMsg.SetValue('error', ['Delete Data', 'Data deleted .....'], 2000, true)
          },
          error: (error) => {
            console.error('Error deleting data:', error);
          },
          complete: () => {
            console.log('Delete Kontrak Complete');
            this.myAppService.isLoading = false;
            this.form = this.createForm();
            this.myButton = new MyButtonClass();
            this.myAppService.isLoading = false;
            this.refreshListKontrakSales();
            this.selectedKeysGrid1 = [];
          }
        })
        break;
    }
  }

  // Create Form

  private createForm(data?: SalesKontrakClass): FormGroup {
    const model = data ?? new SalesKontrakClass();
    model.tgl_kon = data?.tgl_kon ?? this.currDate.date;
    model.id = data?.id ?? this.currDate.strDate + "-" + model.prod;
    const result = this.fb.group({
      _id: [model._id],
      id: [model.id, Validators.required],
      prod: [model.prod, Validators.required],
      id_supp: [model.id_supp, Validators.required],
      nm_supp: [{value: model.nm_supp, disabled: true}, Validators.required],
      hrg: [model.hrg, [Validators.required, Validators.min(0.1)]],
      in_ex: [model.in_ex, Validators.required],
      jml: [model.jml, [Validators.required, Validators.min(0)]],
      mutu: [model.mutu, Validators.required],
      no_kon: [model.no_kon, Validators.required],
      ppn_pr: [model.ppn_pr, [Validators.required, Validators.min(0)]],
      ppn_rp: [model.ppn_rp, [Validators.required, Validators.min(0)]],
      said: [model.said],
      tgl_kon: [new Date(model.tgl_kon), Validators.required],
      total: [model.total],
      delivery_items: [model.delivery_items ?? []],
      sisa: [model.sisa ?? 0],
      terkirim: [model.terkirim]
    });
    this.currDate = new CurrDateClass(new Date(model.tgl_kon))
    // if (data) {
    //   result.patchValue({nm_supp: this.GetSuppNameValue(model.id_supp)});
    // }
      console.log('Data', model);
    return result;
  }

  /**
   * Hitung ulang ppn_rp, total, dan terbilang
   */
  private hitungTotal(): void {
    const hrg: number = this.form.get('hrg')?.value ?? 0;
    const jml: number = this.form.get('jml')?.value ?? 0;
    const ppn_pr: number = this.form.get('ppn_pr')?.value ?? 0;
    const subtotal = hrg * jml;
    const ppn_rp = subtotal- (subtotal/1.11);
    // const total = subtotal + ppn_rp;
    const total = subtotal;
    // this.form.patchValue({ ppn_rp, total });
    this.form.patchValue({ppn_rp: ppn_rp});
    this.form.patchValue({total: total});
    this.terbilangTotal = terbilang(total);  // <-- update terbilang
    this.form.get('said')?.setValue(this.terbilangTotal);
  }

  public onHrgOrJmlChange(): void {
    const hrg: number = this.form.get('hrg')?.value ?? 0;
    const jml: number = this.form.get('jml')?.value ?? 0;
    const ppn_pr: number = this.form.get('ppn_pr')?.value ?? 0;
    const subtotal = hrg * jml;
    const ppn_rp = subtotal * (ppn_pr / 100);
    const total = subtotal;

    this.form.patchValue({ppn_rp: ppn_rp, total: total});
    // this.form.patchValue({total: total});
    this.terbilangTotal = terbilang(total);  // <-- update terbilang
    this.form.get('said')?.setValue(this.terbilangTotal);
  }

  public onPpnPrChange(): void {
    const hrg: number = this.form.get('hrg')?.value ?? 0;
    const jml: number = this.form.get('jml')?.value ?? 0;
    const ppn_pr: number = this.form.get('ppn_pr')?.value ?? 0;
    const subtotal = hrg * jml;
    const ppn_rp = subtotal * (ppn_pr / 100);
    const total = subtotal;

    this.form.patchValue({ppn_rp: ppn_rp, total: total});
    this.terbilangTotal = terbilang(total);  // <-- update terbilang
    this.form.get('said')?.setValue(this.terbilangTotal);
  }

  public onActionButton(action: 'save' | 'clear' | 'delete'): void {
    switch (action) {
      case 'save':
        if (this.form.valid) {
          console.log('Form Value:', this.form.value);
          // TODO: Implement HTTP call save/update
        } else {
          this.form.markAllAsTouched();
        }
        break;
      case 'clear':
        this.form = this.createForm();
        this.myButton = new MyButtonClass();
        break;
      case 'delete':
        // TODO: Implement delete
        break;
    }
  }
}
