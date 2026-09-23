import {Injectable, model} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  CpoClass,
  PkClass,
  PksOlahClass,
  prosesPksOlahClass,
  storageClass,
  SummaryPksOlahClass
} from './update-produksi-pks.class';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {CurrDateClass} from '../../my-app.class';

@Injectable()
export class MyProdPksService {
  get summaryDataPksOlah(): SummaryPksOlahClass {
    return this._summaryDataPksOlah;
  }

  set summaryDataPksOlah(value: SummaryPksOlahClass) {
    this._summaryDataPksOlah = value;
  }
  get frmProdPksOlah(): FormGroup<any> {return this._frmProdPksOlah;}
  set frmProdPksOlah(value: FormGroup<any>) {this._frmProdPksOlah = value;}
  get currDate(): CurrDateClass {return this._currDate;}
  set currDate(value: CurrDateClass) {this._currDate = value;}

  private _summaryDataPksOlah: SummaryPksOlahClass;
  private _frmProdPksOlah: FormGroup<any> = new FormGroup({});
  private _currDate: CurrDateClass = new CurrDateClass(new Date());

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this._summaryDataPksOlah = new SummaryPksOlahClass();

  }

  ResetFormProdPksOlah(data?: PksOlahClass): FormGroup {
    let _dataPksOlah = new PksOlahClass();
    _dataPksOlah.id = this._currDate.strDate
    _dataPksOlah.tgl_entry = new Date();
    const model = data ?? _dataPksOlah
    const cpoModel = model.cpo ?? new CpoClass();
    const pkModel = model.pk ?? new PkClass();

    this._frmProdPksOlah = this.fb.group({
      _id: [model._id],
      id: [model.id],
      tgl: [model.tgl, Validators.required],
      tgl_str: [model.tgl_str],
      tbs_prev: [model.tbs_prev, [Validators.required, Validators.min(0)]],
      tbs_trma: [model.tbs_trma, [Validators.required, Validators.min(0)]],
      tbs_olah: [model.tbs_olah, [Validators.required, Validators.min(0)]],
      // tbs_sisa: [{value: model.tbs_sisa, disabled: false}, [Validators.required, Validators.min(0)]],
      tbs_sisa: [model.tbs_sisa, [Validators.required, Validators.min(0)]],

      cpo_prod: [model.cpo_prod, [Validators.required, Validators.min(0)]],
      // cpo_rend: [{value: model.cpo_rend, disabled: true}, [Validators.required, Validators.min(0)]],
      cpo_rend: [model.cpo_rend, [Validators.required, Validators.min(0)]],

      alb_prod: [model.alb_prod, [Validators.required, Validators.min(0)]],
      air_prod: [model.air_prod, [Validators.required, Validators.min(0)]],
      proses: this.fb.array((model.proses ?? new Array(new prosesPksOlahClass())).map((item) => this.CreateProsesForm(item))),
      cpo: this.fb.group({
        total_stok: [cpoModel.total_stok, [Validators.required, Validators.min(0)]],
        storage: this.fb.array((cpoModel.storage ?? []).map((item) => this.CreateStorageForm(item))),
        sales: [cpoModel.sales],
        tgl_entry: [cpoModel.tgl_entry],
        note: [cpoModel.note],
      }),
      pk: this.fb.group({
        pk_prod: [pkModel.pk_prod, [Validators.required, Validators.min(0)]],
        pk_rend: [pkModel.pk_rend, [Validators.required, Validators.min(0)]], //[pkModel.pk_rend, [Validators.required, Validators.min(0)]],
        pk_stok: [pkModel.pk_stok, [Validators.required, Validators.min(0)]],
        kot: [pkModel.kot, [Validators.required, Validators.min(0)]],
        air: [pkModel.air, [Validators.required, Validators.min(0)]],
        sales: [pkModel.sales],
        tgl_entry: [pkModel.tgl_entry],
        note: [pkModel.note],
      }),
      note: [model.note],
      tgl_entry: [model.tgl_entry],
    });

    return this._frmProdPksOlah;
  }

  CreateProsesForm(data?: prosesPksOlahClass): FormGroup {
    const model = data ?? new prosesPksOlahClass(this._currDate.date);
    return this.fb.group({
      id: [model.id],
      start: [new Date(model.start), Validators.required],
      end: [new Date(model.end), Validators.required],
      note: [model.note],
    });
  }

  CreateStorageForm(data?: storageClass): FormGroup {
    let index= this.storageFormArray.length;
    console.log('index ======', index);
    const model = data ?? new storageClass((index+1).toString());
    return this.fb.group({
      id: [model.id],
      note: [model.note],
      stok: [model.stok, [Validators.required, Validators.min(0)]],
      alb: [model.alb, [Validators.required, Validators.min(0)]],
      air: [model.air, [Validators.required, Validators.min(0)]],
    });
  }

  get storageFormArray(): FormArray {
    return this._frmProdPksOlah.get('cpo.storage') as FormArray;
  }

  AddProsesForm(): void {
    const proses = this._frmProdPksOlah.get('proses') as unknown as FormArray;
    proses.push(this.CreateProsesForm());
  }

  RemoveProsesForm(index: number): void {
    const proses = this._frmProdPksOlah.get('proses') as unknown as FormArray;
    proses.removeAt(index);
  }

  AddStorageForm(): void {
    let index= this.storageFormArray.length;
    console.log('index ======', index);
    const storage = this._frmProdPksOlah.get(['cpo', 'storage']) as unknown as FormArray;
    this.storageFormArray.push(this.CreateStorageForm(new storageClass((index+1).toString())));
  }

  RemoveStorageForm(index: number): void {
    const storage = this._frmProdPksOlah.get(['cpo', 'storage']) as unknown as FormArray;
    storage.removeAt(index);
  }

  public RefreshOptionsStorage(): Observable<any> {
    return this.http.post<any>('/myApp/find-query', {
      collectionName: 'options_storage_view',
      query: {}
    }, {})
  }

  get getProduksi():Observable<any> {
    let param = {
      collectionName: "lsk-pks-olah",
      query: {
        id: this._frmProdPksOlah.get('id')?.value
      }
    }
    return this.http.post<any>("/myApp/find-query", param, {})
  }

  public SaveDataPksOlah(): Observable<any> {
    let param = {
      collectionName: "lsk-pks-olah",
      document: this._frmProdPksOlah.value,
    }
    return this.http.put("/myApp/insert-one", param, {})
  }

  public UpdateDataPksOlah(): Observable<any> {
    let param = {
      collectionName: "lsk-pks-olah",
      document: this.frmProdPksOlah.value,
      filter: {
        _id: this.frmProdPksOlah.get('_id')?.value
      }
    }
    return this.http.put("/myApp/update-one", param, {})
  }

  public DeleteDataPksOlah(): Observable<any> {
    let param = "lsk-pks-olah" + '/' + this._frmProdPksOlah.get('_id')?.value
    return this.http.delete('/myApp/delete-one/' + param)
  }

  public RefreshSummarydataPksOlah(param: any) {

    this.http.post('/mainDashboard/get-pks-proses-by-day-month-year', param, {}).subscribe({
      next: (value: any) => {
        console.log('summaryDataPksOlah: ', value);
        if(value.length == 0) {
          this._summaryDataPksOlah = new SummaryPksOlahClass();
        } else {
          this._summaryDataPksOlah = value[0];
        }
      },
      error: error => {
        console.log('error: ', error);
      },
      complete: () => {

      }
    })
  }

}




