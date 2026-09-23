import { Injectable } from '@angular/core';
import {CompanyClass, CompanySelectedClass, CurrDateClass} from '../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {
  DeliveryTbsReportClass,
  PanenKebunClass,
  PenerimaanPksClass,
  TbsDeliveryClass
} from './delivery-tbs/delivery-tbs.class';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {SummaryDailyPanenSummaryTbsClass} from './daily-panen-tbs/daily-panen-tbs.class';

@Injectable()
export class ProductionService {
  get dataDailyPanenSummary(): SummaryDailyPanenSummaryTbsClass {
    return this._dataDailyPanenSummary;
  }

  set dataDailyPanenSummary(value: SummaryDailyPanenSummaryTbsClass) {
    this._dataDailyPanenSummary = value;
  }

  get selectedKeysKbn(): { [p: string]: any[] } {
    return this._selectedKeysKbn;
  }

  set selectedKeysKbn(value: { [p: string]: any[] }) {
    this._selectedKeysKbn = value;
  }
  get selectedTable2Keys(): number[] {
    return this._selectedTable2Keys;
  }

  set selectedTable2Keys(value: number[]) {
    this._selectedTable2Keys = value;
  }
  get frmDailyPanen(): FormGroup {return this._frmDailyPanen;}
  set frmDailyPanen(value: FormGroup) {this._frmDailyPanen = value;}
  get frmDeliveryTbs(): FormGroup {return this._frmDeliveryTbs;}
  set frmDeliveryTbs(value: FormGroup) {this._frmDeliveryTbs = value;}
  get isLoading(): boolean {return this._isLoading;}
  set isLoading(value: boolean) {this._isLoading = value;}
  get deliveryTbsReport(): DeliveryTbsReportClass {return this._deliveryTbsReport;}
  set deliveryTbsReport(value: DeliveryTbsReportClass) {this._deliveryTbsReport = value;}
  get defCompany(): CompanySelectedClass {return this._defCompany;}
  set defCompany(value: CompanySelectedClass) {this._defCompany = value;}
  get currDate(): CurrDateClass {return this._currDate;}
  set currDate(value: CurrDateClass) {this._currDate = value;}

  private _frmDailyPanen: FormGroup;
  private _frmDeliveryTbs: FormGroup
  private _isLoading: boolean;
  private _deliveryTbsReport: DeliveryTbsReportClass;
  private _defCompany: CompanySelectedClass
  private _currDate: CurrDateClass;
  private _selectedTable2Keys: number[] = [];
  private _selectedKeysKbn: { [key: string]: any[] } = {};
  private _maxDate: Date = new Date();
  private _dataDailyPanenSummary: SummaryDailyPanenSummaryTbsClass;
  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this._frmDailyPanen = new FormGroup({});
    this._frmDeliveryTbs = new FormGroup({});
    this._isLoading = false;
    this._deliveryTbsReport = new DeliveryTbsReportClass();
    this._defCompany = new CompanySelectedClass();
    this._currDate = new CurrDateClass(new Date());
    this._frmDeliveryTbs = this.CreateTbsDeliveryForm();
    this._dataDailyPanenSummary = new SummaryDailyPanenSummaryTbsClass();
  }

  get maxDate(): Date {
    const date = new Date();

    this._maxDate = new Date();
    return this._maxDate;
  }

  GetDisabledDatesFromToday(date: Date): Date[] {
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-based, misal Juli = 6
    const today = date.getDate();

    // Cari jumlah hari dalam bulan berjalan
    const lastDay = new Date(year, month + 1, 0).getDate();

    // Array sisa tanggal (mulai besok)
    const disabledDates: Date[] = [];
    for (let d = today + 1; d <= lastDay; d++) {
      disabledDates.push(new Date(year, month, d));
    }
    return disabledDates;
    // Contoh penggunaan:
    // const hariIni = new Date(2026, 6, 1); // 1 Juli 2026 (Juli = 6)
  // public disabledDates: Date[] = getDisabledDatesFromToday(hariIni);
  }



  GetQuerById(param: any) {
    return this.http.post<any>('/myApp/find-by-query', param, {}).pipe(
      map((value: any) => {
        console.log('value of find by id', value);
        return value;
      })
    )
  }

  GetListDataPks() {
    let _listDataPks: any[] = [];
    return this.http.get('/myApp/get-list-pks/' + "lsk-data-pks").pipe(map((response: any) => {
      if (response.length > 0) {
        _listDataPks = response.slice();
      } else {
        _listDataPks = []
      }
      return _listDataPks;
    }))
  }

  public GetPemanen(param: any): Observable<any> {
    return this.http.post('/myCrude/get-pemanen', param, {})
      .pipe(
        map((data:any) => {
          return data;
        })
      )
  }

  GetListHaStatement() {
    return this.http.post('/myCrude/get-ha-statement', {
      collectionName: "lsk-ha-statement",
      filter: {id: this._defCompany.id}
    }).pipe(map((response: any) => {
      if (response) {
        return response;
      }
    }))
  }

  public GetDailyPanenById(param: any): Observable<any> {
    return this.http.post('/myCrude/get-daily-panen', param, {})
      .pipe(
        map((data:any) => {
          return data
        })
      )
  }

  public RefreshDailyDeliveryTbs() {
    this.isLoading = true;
    this.deliveryTbsReport = new DeliveryTbsReportClass();
    let param = {
      collectionName: 'lsk-delivery-tbs',
    //   filter: {
    //     id: this.frmDeliveryTbs.get('id')?.value,
    //   }
      filter: {
        year: this._currDate.year,
        month: this._currDate.month,
        divisi: this.frmDeliveryTbs.get('divisi')?.value,
      }
    }
    console.log('Param Delivery TBS', param);
    this.http.post('/myDashboard/get-daily-delivery-tbs-1', param, {}).subscribe({
      next: (value: any) => {
        // console.log('Value Daily Delivery TBS', value)
        if(value.length === 0) {
          this._deliveryTbsReport = new DeliveryTbsReportClass();
          console.log('deliverytbsreport', this.deliveryTbsReport )
        } else {
          this.deliveryTbsReport = value[0];
          console.log('deliveryTbsReport', this._deliveryTbsReport);
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this.isLoading = false;
        // console.log('complete');
      }
    })
    // console.log('Param Delivery TBS gms', param);
  }

  public CreateTbsDeliveryForm(data?: TbsDeliveryClass): FormGroup {
    if (data) {
      data.tgl_brkt = new Date(data.tgl_brkt);
      data.tgl_kirim = new Date(data.tgl_kirim);
      data.tgl_muat = new Date(data.tgl_muat);
      data.tgl_panen = new Date(data.tgl_panen);
      data.spb_date = new Date(data.spb_date);
      data.lst_updt = new Date(data.lst_updt);
      data.penerimaan_pks.tgl_mas = new Date(data.penerimaan_pks.tgl_mas);
      data.penerimaan_pks.tgl_kel = new Date(data.penerimaan_pks.tgl_kel);
    } else {
      this._currDate = new CurrDateClass(new Date());
    }

    let __id = this._defCompany.id + this._currDate.strMonthYear;

    return this.fb.group({
      _id: [data?._id ?? undefined],
      id: [data?.id ?? __id, Validators.required],
      comp_id: [data?.comp_id ?? this.defCompany.comp_id, Validators.required],
      comp_est: [data?.comp_est ?? this.defCompany.comp_est, Validators.required],
      divisi: [data?.divisi ?? this.defCompany.divisi, Validators.required],
      ve_id: [data?.ve_id ?? null, Validators.required],
      tgl_panen: [data?.tgl_panen ?? new Date(), Validators.required],
      tgl_muat: [data?.tgl_muat ?? new Date(), Validators.required],
      tgl_brkt: [data?.tgl_brkt ?? new Date(), Validators.required],
      tgl_kirim: [data?.tgl_kirim ?? new Date(), Validators.required],
      drv_nm: [data?.drv_nm ?? null, Validators.required],
      no_spb: [data?.no_spb ?? null, Validators.required],
      spb_kbn: [data?.spb_kbn ?? null, Validators.required],
      monthYearStr: [data?.monthYearStr ?? this.currDate.strMonthYear],
      brt_tot_kbn: [data?.brt_tot_kbn ?? 0, Validators.required],
      brt_nto: [data?.brt_nto ?? 0, Validators.required],
      spb_date: [data?.spb_date ?? new Date()],
      lst_updt: [data?.lst_updt ?? new Date()],
      tgl_entry: [data?.tgl_entry ?? new Date(), Validators.required],
      year_panen: [data?.year_panen ?? this.currDate.year, Validators.required],
      note: [data?.note ?? ''],
      panen_kebun: this.fb.array(
        (data?.panen_kebun ?? []).map(k => this.createPanenKebunForm(k))
      ),
      penerimaan_pks: this.createPenerimaanPksForm(data?.penerimaan_pks ?? new PenerimaanPksClass())
    });

  }



  private createPanenKebunForm(data?: PanenKebunClass): FormGroup {
    return this.fb.group({
      id_blok: [data?.id_blok ?? ''],
      blok: [data?.blok ?? ''],
      jml_jjg: [data?.jml_jjg ?? 0, Validators.required],
      kmdl: [data?.kmdl ?? 0],
      brdln: [data?.brdln ?? 0],
      jml_brt: [data?.jml_brt ?? 0],
    });
  }

  private createPenerimaanPksForm(data?: PenerimaanPksClass): FormGroup {
    if (data) {
      data.tgl_mas = new Date(data.tgl_mas);
      data.tgl_kel = new Date(data.tgl_kel);
    }
    return this.fb.group({
      id_pks: [data?.id_pks ?? 'LSK-01', Validators.required],
      no_spb_pks: [data?.no_spb_pks ?? null, Validators.required],
      krn_tbg: [data?.krn_tbg ?? null, Validators.required],
      tgl_mas: [data?.tgl_mas ?? new Date(), Validators.required],
      tgl_kel: [data?.tgl_kel ?? new Date(), Validators.required],
      brt_bto: [data?.brt_bto ?? 0, Validators.min(1)], // If this should be a number, update accordingly
      brt_tra: [data?.brt_tra ?? 0, Validators.min(1)],
      brt_nto: [data?.brt_nto ?? 0, Validators.min(1)],
      sort_kg: [data?.sort_kg ?? 0, Validators.min(0)],
      sort_pr: [data?.sort_pr ?? 0],
      note: [data?.note ?? ''],
    });
  }

  public ResetDailyPanenForm(company: CompanyClass, data?: any): FormGroup {
    let id = this._defCompany.SetId(company);
    let _astn: string = company.estate[this.defCompany.indexEst].divisi[this.defCompany.indexDiv].astn[0];
    let _mdr_pn: string = company.estate[this.defCompany.indexEst].divisi[this.defCompany.indexDiv].mdr_pn[0];
    let _krni_pn: string = company.estate[this.defCompany.indexEst].divisi[this.defCompany.indexDiv].krni_pn[0];
    return this.fb.group({
      _id: [data === undefined ? null : data._id],
      id: [data === undefined ? id : data.id, Validators.required],
      comp_id: [data === undefined ? this.defCompany.comp_id : data.comp_id],
      comp_est: [data === undefined ? this.defCompany.comp_est : data.comp_est],
      divisi: [data === undefined ? this.defCompany.divisi : data.divisi, Validators.required],
      tgl_pn: [data === undefined ? this.currDate.date : new Date(data.tgl_pn), Validators.required],
      tgl_pn_str: [data === undefined ? this.currDate.dateToStr : data.tgl_pn_str, Validators.required],
      nm_pn: [data === undefined ? null : data.nm_pn, Validators.required],
      nm_id: [data === undefined ? null : data.nm_id],
      bjr: [data === undefined ? 0 : data.bjr, Validators.required],
      jml_jjg: [data === undefined ? 0 : data.jml_jjg, Validators.min(1)],
      rp_kg: [data === undefined ? 0 : data.rp_kg],
      tot_rp: [data === undefined ? 0 : data.tot_rp],
      kg_brt: [data === undefined ? 0 : data.kg_brt, Validators.min(1)],
      id_blok: [data === undefined ? null : data.id_blok, Validators.required],
      blok: [data === undefined ? null : data.blok, Validators.required],
      astn: [data === undefined ? _astn : data.astn, Validators.required],
      mdr_pn: [data === undefined ? _mdr_pn : data.mdr_pn, Validators.required],
      krni_pn: [data === undefined ? _krni_pn : data.krni_pn, Validators.required],
      tgl_str: [data === undefined ? this.currDate.strDate : data.tgl_str, Validators.required],
      tgl_entry: [data === undefined ? new Date() : data.tgl_entry],
    })

  }

  /**
   * service for update daily panen
   */

  public GetSummaryDailyPanen(param: any): Observable<any> {
    return this.http.post('/myCrude/get-new-summary-daily-panen', param, {})
      .pipe(
        map((data: any) => {
          return data
        })
      )
  }

  public GetSummaryDailyPanenSummary(param: any): Observable<any> {
    return this.http.post('/myCrude/get-new-summary-daily-panen-summary', param, {})
      .pipe(
        map((data: any) => {
          return data
        })
      )
  }


}
