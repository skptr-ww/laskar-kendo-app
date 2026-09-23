import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormArray, Validators} from '@angular/forms';
import {MyAppService} from '../../my-app.service';
import {SalesKontrakClass, SalesDeliveryItemsClass} from '../sales-kontrak-app/sales-kontrak.class';
import {CurrDateClass, MyButtonClass} from '../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {GroupDescriptor} from '@progress/kendo-data-query';
import {gearIcon, pencilIcon, plusIcon, printIcon, saveIcon, trashIcon} from '@progress/kendo-svg-icons';

@Component({
  selector: 'app-sales-kontrak-delivery-new-app',
  standalone: false,
  templateUrl: './sales-kontrak-delivery-new-app.html',
  styleUrls: ['./sales-kontrak-delivery-new-app.css', '../my-grid-style.css']
})
export class SalesKontrakDeliveryNewApp implements OnInit {

  public headerTitle: string = 'Sales Kontrak Delivery New';
  public form: FormGroup = new FormGroup({});
  public currDate: CurrDateClass = new CurrDateClass(new Date());
  public listKontrakSales: any[] = [];
  public group: GroupDescriptor[] = [
    {field: 'produk',}
  ]
  selectedKeysGrid1: number[] = []
  selectedKeysGrid2: number[] = []
  isLoadingGrid1: boolean = false;
  isLoadingGrid2: boolean = false;
  public salesKontrakData: SalesKontrakClass = new SalesKontrakClass();
  public summaryGrid1: any = {
    total_cpo: 0,
    total_pk: 0,
    jml_delivery: 0
  }
  public icon = {
    plus: plusIcon,
    pencil: pencilIcon,
    save: saveIcon,
    delete: trashIcon,
    print: printIcon,
    refresh: gearIcon
  }
  public showInputDelivery: boolean = false;
  public frmDelivery: FormGroup = new FormGroup({});
  public myButton: MyButtonClass = new MyButtonClass();
  public salesKontrakSelectedGrid1: any

  constructor(
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    myAppService.isLoading = false;
  }


  ngOnInit(): void {
    this.form = this.createForm();
    //console.log('form', this.form.value);
    this.refreshSelectedSalesKontrak();
  }

  private refreshSelectedSalesKontrak() {
    this.myAppService.isLoading = true;
    let param = {
      collectionName: "lsk-kontrak-sales",
      month: this.currDate.month,
      year: this.currDate.year,
      user: this.myAppService.myUsers.nick_name
    }
    this.isLoadingGrid1 = true;
    this.summaryGrid1.cpo = 0;
    this.summaryGrid1.pk = 0;

    this.http.post('myCrude/get-selected-kontrak-sales', param, {}).subscribe({
      next: (data: any) => {
        if (data.length > 0) {
          this.listKontrakSales = data.slice();
          this.selectedKeysGrid1 = [0];
          console.log('listKontrakSales', this.listKontrakSales);
          this.listKontrakSales.forEach((item: any) => {
            if (item.produk === 'Cpo') {
              this.summaryGrid1.cpo += item.jml;
            }
            if (item.produk === 'Pk') {
              this.summaryGrid1.pk += item.jml;
            }
          })
        } else {
          this.listKontrakSales = [];
          this.selectedKeysGrid1 = [];
        }
        this.myAppService.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error fetching data:', error);
      }, complete: () => {
        console.log('Refresh Selected Sales Kontrak Complete', this.listKontrakSales[this.selectedKeysGrid1[0]]);
        console.log('selectedGrid1 ==========================', this.selectedKeysGrid1);
        if(this.selectedKeysGrid1.length === 0) {
          this.selectedKeysGrid1 = [0];
          this.salesKontrakSelectedGrid1 = this.listKontrakSales[0];
        }
        this.refreshDataSales(this.listKontrakSales[this.selectedKeysGrid1[0]]);
        setTimeout(() => {
          this.isLoadingGrid1 = false;
        }, 500)
      }
    })

  }

  OnClickRefreshGrid2() {
    this.refreshDataSales(this.listKontrakSales[this.selectedKeysGrid1[0]]);
  }

  private refreshDataSales(data?: any) {
    console.log('data', data);
    this.isLoadingGrid2 = true;
    if(data) {
      const _id = data._id ?? this.listKontrakSales[this.selectedKeysGrid1[0]]._id
      console.log("selectedKeysGrid", this.selectedKeysGrid1, _id);
      let param = {
        collectionName: "lsk-kontrak-sales",
        query: {
          _id: _id
        }
      }
      this.myAppService.FindByQuery(param).subscribe({
        next: (data: any) => {
          console.log('RESULT DATA SALES KONTRAK', data);
          this.salesKontrakData = data;
          this.form = this.createForm(data);
          this.summaryGrid1.jml_delivery = this.getTotalJumlah;
        },
        error: (error: any) => {
          this.isLoadingGrid2 = false;
          console.error('Error fetching data:', error);
        },
        complete: () => {
          this.isLoadingGrid2 = false;
          // this.refreshSelectedSalesKontrak();
        }
      })
    }
  }

  private createForm(model: SalesKontrakClass = new SalesKontrakClass()): FormGroup {
    return this.fb.group({
      _id: [model._id],
      id: [model.id, Validators.required],
      prod: [model.prod, Validators.required],
      id_supp: [model.id_supp, Validators.required],
      nm_supp: [model.nm_supp, Validators.required],
      hrg: [model.hrg, [Validators.required, Validators.min(0)]],
      in_ex: [model.in_ex],
      jml: [model.jml, [Validators.required, Validators.min(0)]],
      mutu: [model.mutu],
      no_kon: [model.no_kon, Validators.required],
      ppn_pr: [model.ppn_pr, [Validators.min(0)]],
      ppn_rp: [model.ppn_rp, [Validators.min(0)]],
      said: [model.said],
      tgl_kon: [new Date(model.tgl_kon), Validators.required],
      total: [model.total, [Validators.min(0)]],
      delivery_items: this.fb.array(
        (model.delivery_items || []).map(item => this.createDeliveryItemForm(item))
      ),
      sisa: [model.sisa, [Validators.min(0)]],
      terkirim: [model.terkirim, [Validators.min(0)]],
    });
  }

  private createDeliveryItemForm(item: SalesDeliveryItemsClass = new SalesDeliveryItemsClass()): FormGroup {
    return this.fb.group({
      tgl_delivery: [new Date(new CurrDateClass(new Date(item.tgl_delivery)).dateToStr), Validators.required],
      no_srt_jln: [item.no_srt_jln, Validators.required],
      jml_kon_kg: [item.jml_kon_kg, [Validators.required, Validators.min(0)]],
      day: [item.day],
      no_do: [item.no_do, Validators.required],
      trnspt: [item.trnspt, Validators.required],
      jam_klr: [new Date(item.jam_klr)],
      jam_msk: [new Date(item.jam_msk)],
      kg_klr: [item.kg_klr, [Validators.min(0)]],
      kg_msk: [item.kg_msk, [Validators.min(0)]],
      kg_nto: [{value: item.kg_nto, disabled:  false}, [Validators.min(0)]],
      no_sgl: [item.no_sgl, Validators.required],
      air: [item.air, [Validators.min(0)]],
      alb: [item.alb, [Validators.min(0)]],
      ve_id: [item.ve_id, Validators.required],
      drv_nm: [item.drv_nm, Validators.required],
    });
  }

  get deliveryItems(): FormArray {
    return this.form.get('delivery_items') as FormArray;
  }

  public addDeliveryItem(data?: SalesDeliveryItemsClass): void {
    this.deliveryItems.push(this.createDeliveryItemForm(data));
  }

  private deleteDeliveryItem(index: number): void {
    if (index >= 0 && index < this.deliveryItems.length) {
      this.deliveryItems.removeAt(index);
    }
  }



  InputValueChange(event: any, options: 'kg-nto' | 'date_kon' | 'no_kon' | 'selected-grid' | 'selected-grid-2') {
    switch (options) {
      case 'date_kon':
        this.currDate = new CurrDateClass(event);
        this.refreshSelectedSalesKontrak();
        break;
      case 'no_kon':
        break;
      case 'selected-grid':
        const data = event.selectedRows[0].dataItem
        this.salesKontrakSelectedGrid1 = data;
        console.log('event grid', this.salesKontrakSelectedGrid1, this.selectedKeysGrid1)
        this.refreshDataSales(data)
        break;
      case 'selected-grid-2':
        // console.log('event grid 2', event, this.selectedKeysGrid2)
        const index = event.selectedRows[0].index;
        //console.log('selectedItem', this.deliveryItems.controls[index].value);
        this.frmDelivery = this.createDeliveryItemForm(this.deliveryItems.controls[index].value);
        //console.log('frmDelivery value after click edit', this.frmDelivery.value)
        break;
      case 'kg-nto':
        //console.log('kg-nto', event);
        this.frmDelivery.patchValue({
          kg_nto: this.frmDelivery.get('kg_klr')?.value - this.frmDelivery.get('kg_msk')?.value
        })
        break;
    }
  }

  MyButtonAction(event: any, options: 'close' | 'cancel' | 'save' | 'delete') {
    switch (options) {
      case 'close':
        this.showInputDelivery = false;
        this.frmDelivery = this.createDeliveryItemForm();
        break;
      case 'save':
        this.myAppService.isLoading = true;
        this.form.patchValue({
          sisa: this.form.get('jml')?.value - this.getTotalJumlah,
        })
        this.frmDelivery.patchValue({
          day: new CurrDateClass(this.frmDelivery.get('tgl_delivery')?.value).day,
        })
        if (this.myButton.save.text === 'Save') {
          //new delivery
          this.frmDelivery.patchValue({
            jml_kon_kg: this.form.get('jml')?.value,

          });
          this.frmDelivery.get('kg_nto')?.enable()
          this.addDeliveryItem(this.frmDelivery.value);
          // this.OnUpdateSalesNewDeliveryFromForm();
        } else {
          //edit delivery by index
          const selectedIndex = this.selectedKeysGrid2[0];
          // UPDATE FORM ARRAY DI INDEX TERSEBUT DENGAN DATA DARI frmDelivery
          this.deliveryItems.at(selectedIndex).patchValue(this.frmDelivery.getRawValue());
          //console.log('frmDelivery value after click edit', this.frmDelivery.value)
          //console.log('form after edit', this.form.value)
          // this.myAppService.isLoading = false;
        }
        this.OnUpdateSalesNewDeliveryFromForm();
        break;
    }
  }

  OnClickPrintDelivery() {

  }

  /**
   * section update delivery
   */
  OnClickDeleteDeliveryItem() {
    const index = this.selectedKeysGrid2[0];
    this.deleteDeliveryItem(index);
    this.OnUpdateSalesNewDeliveryFromForm()
  }

  public OnClickEditDeliveryItem() {
    //console.log('frmDelivery', this.frmDelivery.value);
    //console.log('selectedKeysGrid2', this.selectedKeysGrid2);
    this.myButton.SetUpdate();
    this.showInputDelivery = true;
  }

  public OnclickAddDeliveryItem() {
    // Ambil nilai dari form
    const noKonValue = this.form.get('no_kon')?.value; // atau this.form.get('no_kon')?.value
    this.frmDelivery = this.createDeliveryItemForm();
    this.frmDelivery.patchValue({
      no_do: noKonValue.substring(0,2),
      trnspt: this.form.get('id_supp')?.value
    })
    //console.log('frmDelivery Click Add', this.frmDelivery.value)
    this.myButton = new MyButtonClass();
    this.showInputDelivery = true;
  }

  private OnUpdateSalesNewDeliveryFromForm() {
    this.sortDeliveryItemsByDay();
    //console.log('form new Save', this.frmDelivery.value)
    this.form.patchValue({
      sisa: this.hitungSisaAkhir(),
      terkirim: this.terkirimDeliveryItem
    })
    console.log('form update Save', this.form.value)
    let param = {
      collectionName: "lsk-kontrak-sales",
      document: this.form.value,
      filter: {
        _id: this.form.get('_id')?.value,
      }
    }
    this.myAppService.UpdataData(param).subscribe({
      next: (data: any) => {
        console.log('RESULT UPDATE DATA', data);
        this.showInputDelivery = false;
        this.frmDelivery = this.createDeliveryItemForm();
      },
      error: (error: any) => {
        //console.error('Error fetching data:', error);
        this.myAppService.isLoading = false;
      },
      complete: () => {
        this.myAppService.isLoading = false;
        // this.refreshDataSales(this.salesKontrakData);
        this.refreshSelectedSalesKontrak();
        this.selectedKeysGrid2 = [];
      }
    })
  }

  private sortDeliveryItemsByDay(): void {
    // 1. Ambil semua data value dari form array
    const itemsValue = this.deliveryItems.getRawValue();

    // 2. Lakukan sorting berdasarkan property 'day' secara ascending
    itemsValue.sort((a: any, b: any) => {
      const dayA = a.day || 0; // fallback ke 0 jika null/undefined
      const dayB = b.day || 0;
      return dayA - dayB;
    });

    // 3. Kembalikan data yang sudah di-sort ke dalam FormArray
    this.deliveryItems.setValue(itemsValue, { emitEvent: false });
  }

  public OnChangeDateDelivery(event: any) {
    //console.log('event', event);
    this.frmDelivery.patchValue({
      day: new CurrDateClass(event).day,
      jam_klr: new Date(new CurrDateClass(event).dateToStr),
      jam_msk: new Date(new CurrDateClass(event).dateToStr)
    })
    //console.log('frmDelivery', this.frmDelivery.value)
  }

  get maxDate(): Date {
    const date = new Date();

    const maxDate = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,    // hari terakhir bulan
      23,   // jam 23
      0,    // menit 0
      0,    // detik 0
      0     // millisec 0
    );
    return maxDate;
  }


  // get terkirimDeliveryItem() {
  //   let terkirim = 0;
  //   this.deliveryItems.controls.forEach((ctrl) => {
  //     terkirim += ctrl.get('kg_nto')?.value;
  //     console.log('terkirimDeliveryItem', terkirim);
  //   })
  //   return terkirim;
  // }

  get terkirimDeliveryItem(): number {
    return this.deliveryItems.controls.reduce((sum, ctrl) =>
      sum + (Number(ctrl.get('kg_nto')?.value) || 0), 0
    );
  }


  get getTotalJumlah() {
    return this.deliveryItems.controls.reduce((sum, ctrl) => {
      const value = ctrl.get('kg_nto')?.value;
      return sum + (Number(value) || 0); // Convert ke number
    }, 0);
  }


  public hitungSisaPerBaris(index: number): number {
    // 1. Ambil nilai total kontrak (dari properti yang sudah Anda simpan)
    const totalKontrak = this.form.get('jml')?.value || 0;

    // 2. Jumlahkan nilai pengiriman (kg_nto) dari baris ke-0 sampai baris ke-{index}
    let akumulasiDelivery = 0;
    for (let i = 0; i <= index; i++) {
      const kgNto = this.deliveryItems.at(i)?.get('kg_nto')?.value || 0;
      akumulasiDelivery += Number(kgNto);
    }

    // 3. Sisa = Total Kontrak - Akumulasi Pengiriman sampai baris ini
    return akumulasiDelivery - totalKontrak;
  }

  // Method untuk menampilkan sisa akhir di footer
  public hitungSisaAkhir(): number {
    const totalBaris = this.deliveryItems.length;
    if (totalBaris === 0) {
      return this.form.get('jml')?.value || 0; // Jika belum ada delivery, sisa = total kontrak
    }
    // Sisa akhir sama dengan sisa pada baris terakhir
    return this.hitungSisaPerBaris(totalBaris - 1);
  }


}
