import {SHORT_MONTH_STR} from '../../assets/options';


export class thisDateClass {
  _id: number;
  tot_brt_nto: number;
  tot_sort_kg: number;
  avg_sort_pr: number;
  constructor() {
    this._id = 0;
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
  }
}

export class RealisasiTbsByMonthYear{
  _id : string;
  month_str : string;
  bln_thn_mas : string;
  total_brt_nto1 : number;
  total_sort_kg : number;
  total_brt_nto2 : number;
  avg_sort_pr : number;
  thisDate : thisDateClass;

  constructor() {
    this._id = "";
    this.month_str = "";
    this.bln_thn_mas = "";
    this.total_brt_nto1 = 0;
    this.total_sort_kg = 0;
    this.total_brt_nto2 = 0;
    this.avg_sort_pr = 0;
    this.thisDate = new thisDateClass();
  }
}

export class DataRealisasiIntiClass {
  gms: RealisasiTbsByMonthYear;
  gmd: RealisasiTbsByMonthYear;
  gmt: RealisasiTbsByMonthYear;
  phk3: RealisasiTbsByMonthYear;
  constructor() {
    this.gms = new RealisasiTbsByMonthYear();
    this.gmd = new RealisasiTbsByMonthYear();
    this.gmt = new RealisasiTbsByMonthYear();
    this.phk3 = new RealisasiTbsByMonthYear();
  }

  public GetSummary(data: DataRealisasiIntiClass): SummaryTbsClass {
    const _total_brt_nto1 = data.gms.total_brt_nto1 + data.gmd.total_brt_nto1 + data.gmt.total_brt_nto1 + data.phk3.total_brt_nto1;
    const _total_sort_kg = data.gms.total_sort_kg + data.gmd.total_sort_kg + data.gmt.total_sort_kg + data.phk3.total_sort_kg;
    const _total_brt_nto2 = data.gms.total_brt_nto2 + data.gmd.total_brt_nto2 + data.gmt.total_brt_nto2 + data.phk3.total_brt_nto2;
    const _avg_sort_pr = (data.gms.avg_sort_pr + data.gmd.avg_sort_pr + data.gmt.avg_sort_pr + data.phk3.avg_sort_pr) / 4;
    const _thisDate = {
      _id: data.gms.thisDate._id,
      tot_brt_nto: data.gms.thisDate.tot_brt_nto + data.gmd.thisDate.tot_brt_nto + data.gmt.thisDate.tot_brt_nto + data.phk3.thisDate.tot_brt_nto,
      tot_sort_kg: data.gms.thisDate.tot_sort_kg + data.gmd.thisDate.tot_sort_kg + data.gmt.thisDate.tot_sort_kg + data.phk3.thisDate.tot_sort_kg,
      avg_sort_pr: (data.gms.thisDate.avg_sort_pr + data.gmd.thisDate.avg_sort_pr + data.gmt.thisDate.avg_sort_pr + data.phk3.thisDate.avg_sort_pr)/4,

    }
    return {
      month_str: data.gms.month_str,
      bln_thn_mas: data.gms.bln_thn_mas,
      total_brt_nto1: _total_brt_nto1,
      total_sort_kg: _total_sort_kg,
      total_brt_nto2: _total_brt_nto2,
      avg_sort_pr: _avg_sort_pr,
      thisDate: _thisDate
    };
  }
}

export class SummaryTbsClass {
  month_str: string;
  bln_thn_mas: string;
  total_brt_nto1: number;
  total_sort_kg: number;
  total_brt_nto2: number;
  avg_sort_pr: number;
  thisDate: thisDateClass;
  constructor() {
    this.month_str = "";
    this.bln_thn_mas = "";
    this.total_brt_nto1 = 0;
    this.total_brt_nto1 = 0
    this.total_sort_kg = 0
    this.total_brt_nto2 = 0;
    this.avg_sort_pr = 0;
    this.thisDate = new thisDateClass();
  }
}

/**
 * Summary Data TBS by Month Year
 * Divisi & PHK-3
 */

class itemsClass {
    tot_brt_nto1: number;
    tot_sort_kg: number;
    tot_brt_nto2: number;
    avg_sort_pr: number;
    constructor() {
      this.tot_brt_nto1 = 0;
      this.tot_sort_kg = 0;
      this.tot_brt_nto2 = 0;
      this.avg_sort_pr = 0;
    }
}

export class SummaryTbsByMonthYearClass {
  _id: number;
  month_str: string;
  year: number;
  total_brt_nto1: number;
  total_sort_kg: number;
  total_brt_nto2: number;
  avg_sort_pr: number;
  items: {
    gms: itemsClass,
    gmd: itemsClass,
    gmt: itemsClass,
    phk3: itemsClass,
  }
  constructor(month?: number) {
    this._id = month ?? 0;
    this.month_str = SHORT_MONTH_STR[this._id ?? 0] ?? "";
    this.year = 2026
    this.total_brt_nto1 = 0;
    this.total_sort_kg = 0;
    this.total_brt_nto2 = 0;
    this.avg_sort_pr = 0;
    this.items = {
      gms: new itemsClass(),
      gmd: new itemsClass(),
      gmt: new itemsClass(),
      phk3: new itemsClass()
    }
  }
}

export class SummaryTbsPhkTigaByMonthYear {
  _id: number;
  month_str: string;
  year: number;
  total_brt_nto1: number;
  total_sort_kg: number;
  total_brt_nto2: number;
  avg_sort_pr: number;
  items: {
    phk3: itemsClass,
  }
  constructor() {
    this._id = 0;
    this.month_str = "";
    this.year = 2026
    this.total_brt_nto1 = 0;
    this.total_sort_kg = 0;
    this.total_brt_nto2 = 0;
    this.avg_sort_pr = 0;
    this.items = {
      phk3: new itemsClass()
    }
  }
}

export class SummaryTbsByYearClass {
  _id: number;
  total_gms: number;
  total_gmd: number;
  total_gmt: number;
  total_div: number;
  total_phk3: number;
  grand_total: number;
  constructor(summary?: SummaryTbsByMonthYearClass[]) {
    this._id = 0;
    this.total_gms = 0;
    this.total_gmd = 0;
    this.total_gmt = 0;
    this.total_div = 0;
    this.total_phk3 = 0;
    this.grand_total = 0;
    if(summary) {
      summary.forEach(element => {
        this.total_gms += element.items.gms.tot_brt_nto2;
        this.total_gmd += element.items.gmd.tot_brt_nto2;
        this.total_gmt += element.items.gmt.tot_brt_nto2;
        this.total_phk3 += element.items.phk3.tot_brt_nto2;
      })
      this.total_div = this.total_gms + this.total_gmd + this.total_gmt;
      this.grand_total = this.total_div + this.total_phk3;
    }
  }
}


class itemsClass2 {
  day: number;
  tgl_bln_mas: string;
  bln_thn_mas: string;
  tot_brt_nto: number;
  tot_sort_kg: number;
  avg_sort_pr: number;
  constructor() {
    this.day = 0;
    this.tgl_bln_mas = "";
    this.bln_thn_mas = "";
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
  }
}

class itemsClass1{
  _id?: string;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  itemsClass2: itemsClass2[];
  constructor() {
    this._id = "";
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.itemsClass2 = [];
  }
}

export class DivisiTbsClass {
    gms: itemsClass1;
    gmd: itemsClass1;
    gmt: itemsClass1;
    phk3: itemsClass1;
  constructor() {
    this.gms = new itemsClass1();
    this.gmd = new itemsClass1();
    this.gmt = new itemsClass1();
    this.phk3 = new itemsClass1();
  }

  private GetSummary(data: DivisiTbsClass) {

  }
}


/**
 * Class For Daily TBS by Day Year Month
 * daily-tbs-by-month0year.ts
 * main Dashboard
 */

class valueDivisi{
  tot_brt_nto: number;
  tot_sort_kg: number;
  avg_sort_pr: number;
  constructor() {
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
  }
}


class allDivisiTbsClass {
  gms: valueDivisi;
  gmd: valueDivisi;
  gmt: valueDivisi;
  phk3: valueDivisi;
  constructor() {
    this.gms = new valueDivisi();
    this.gmd = new valueDivisi();
    this.gmt = new valueDivisi();
    this.phk3 = new valueDivisi();
  }

}

export class SummaryTbsByDayYearMonthClass {
  _id: number;
  month: number;
  year: number;
  tgl_bln_mas: string;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  divisi: allDivisiTbsClass;
  constructor() {
    this._id = 0;
    this.month = 0;
    this.year = 0;
    this.tgl_bln_mas = "";
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.divisi = new allDivisiTbsClass();
  }
}

export class SummaryDataClass {
  _id: number;
  total_gms: number;
  total_gmd: number;
  total_gmt: number;
  total_phk3: number;
  total_div: number;
  grand_total: number;
  constructor(summary?: SummaryTbsByDayYearMonthClass[]) {
    this._id = 0;
    this.total_gms = 0;
    this.total_gmd = 0;
    this.total_gmt = 0;
    this.total_phk3 = 0;
    this.total_div = 0;
    this.grand_total = 0;
    if(summary) {
      summary.forEach(element => {
        this.total_gms += element.divisi.gms.tot_brt_nto;
        this.total_gmd += element.divisi.gmd.tot_brt_nto;
        this.total_gmt += element.divisi.gmt.tot_brt_nto;
        this.total_phk3 += element.divisi.phk3.tot_brt_nto;
      })
    }
    this.total_div = this.total_gms + this.total_gmd + this.total_gmt;
    this.grand_total = this.total_div + this.total_phk3;
  }
}

export class itemsSummaryClass {
  id_supplier?: any;
  nm_supplier?: any;
  brt_nto: number;
  sort_kg: number;
  sort_pr: number;
  ve_id: string;
  drv_nm: string;
  note: string;
  constructor() {
    this.id_supplier = "";
    this.nm_supplier = "";
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
    this.ve_id = "";
    this.drv_nm = "";
    this.note = "";
  }
}

export class DayClass {
  _id: number;
  tgl_bln_mas: string;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  items: itemsSummaryClass[];
  constructor() {
    this._id = 1;
    this.tgl_bln_mas = "";
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.items = [];
  }
}

export class SummaryDivisiByDayYearClass {
  _id: string; //Divisi
  month: number;
  year: number;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  day: DayClass[];
  constructor() {
    this._id = "";
    this.month = 0;
    this.year = 0;
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.day = [];
  }
}
