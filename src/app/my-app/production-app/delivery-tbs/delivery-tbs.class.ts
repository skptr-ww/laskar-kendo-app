
export class TotalPanenKebun {
  tot_jml_jjg: number;
  tot_rata_kmdl: number;
  tot_brdln: number;
  tot_jml_brt: number;

  constructor() {
    this.tot_jml_jjg = 0;
    this.tot_rata_kmdl = 0;
    this.tot_brdln = 0;
    this.tot_jml_brt = 0;
  }

  public UpdateTotal(data: PanenKebunClass[]) {
    this.tot_jml_jjg = 0;
    this.tot_rata_kmdl = 0;
    this.tot_brdln = 0;
    this.tot_jml_brt = 0;
    data.forEach(element => {
      this.tot_jml_jjg += element.jml_jjg;
      this.tot_rata_kmdl += element.kmdl;
      this.tot_brdln += element.brdln;
      this.tot_jml_brt += element.jml_brt;
    });
    this.tot_rata_kmdl = this.tot_rata_kmdl / data.length;
  }
}

export class PanenKebunClass {
  id_blok: string;
  blok: string;
  jml_jjg: number;
  kmdl: number;
  brdln: number;
  jml_brt: number;

  constructor() {
    this.id_blok = '';
    this.blok = '';
    this.jml_jjg = 0;
    this.kmdl = 0;
    this.brdln = 0;
    this.jml_brt = 0;
  }
}

export class PenerimaanPksClass {
  id_pks: string;
  no_spb_pks: string;
  tgl_mas: Date;
  tgl_kel: Date;
  brt_bto: number;
  brt_tra: number;
  brt_nto: number;
  sort_kg: number;
  sort_pr: number;
  krn_tbg: string;
  note: string
  constructor() {
    this.id_pks = 'LSK-01';
    this.no_spb_pks = '';
    this.tgl_mas = new Date();
    this.tgl_kel = new Date();
    this.brt_bto = 0;
    this.brt_tra = 0;
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
    this.krn_tbg = '';
    this.note = "";
  }
}

export class TbsDeliveryClass {
  _id: any;
  id: string;
  comp_id: string;
  comp_est: string;
  divisi: string;
  ve_id: string;
  drv_nm: string;
  mngr: string
  astn: string;
  krni_pn: string;
  mdr_pn: string;
  brt_tot_kbn: number;
  brt_nto: number;
  spb_kbn: string;
  no_spb: string;
  my: string;
  tgl_brkt: Date;
  tgl_entry: Date;
  tgl_kirim: Date;
  tgl_muat: Date;
  tgl_panen: Date;
  spb_date: Date;
  lst_updt: Date;
  year_panen: number;
  note: string;
  monthYearStr: string;
  panen_kebun: PanenKebunClass[];
  penerimaan_pks: PenerimaanPksClass;
  constructor() {
    let date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    this._id = null;
    this.id = '';
    this.comp_id = '';
    this.comp_est = '';
    this.divisi = '';
    this.tgl_entry = new Date();
    this.ve_id = '';
    this.drv_nm = '';
    this.mngr = '';
    this.astn = '';
    this.krni_pn = '';
    this.mdr_pn = '';
    this.brt_tot_kbn = 0;
    this.brt_nto = 0;
    this.spb_kbn = '';
    this.no_spb = '';
    this.my = '0';
    this.tgl_brkt = new Date();
    this.tgl_kirim = new Date();
    this.tgl_muat = new Date();
    this.tgl_panen = new Date();
    this.lst_updt = new Date();
    this.spb_date = new Date();
    this.panen_kebun = [];
    this.monthYearStr = month+year.toString();
    this.year_panen = new Date().getFullYear();
    this.note = "";
    this.penerimaan_pks = new PenerimaanPksClass();
  }
}

class itemsDeliveryTbsReportClass {
  _id : string;
  spb_kbn : string;
  no_spb : string;
  tgl_panen : string;
  tgl_bln_panen : string;
  tgl_mas : string;
  tgl_bln_mas : string;
  ve_id : string;
  brt_tot_kbn : number;
  brt_nto : number;
  sort_kg : number;
  sort_pr : number;
  no_spb_pks: string;
  constructor() {
    this._id = '';
    this.spb_kbn = '';
    this.no_spb = '';
    this.tgl_panen = '';
    this.tgl_bln_panen = '';
    this.tgl_mas = '';
    this.tgl_bln_mas = '';
    this.ve_id = '';
    this.brt_tot_kbn = 0;
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
    this.no_spb_pks = '';
  }
}

export class ValueDeliveryTbsReportClass {
  _id : string;
  tgl_panen : Date;
  tot_brt_kbn : number;
  tot_brt_nto : number;
  tot_sort_kg : number;
  avg_sort_pr : number;
  count:  number;
  items: itemsDeliveryTbsReportClass[];
  constructor() {
    this._id = '';
    this.tgl_panen = new Date();
    this.tot_brt_kbn = 0;
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.count = 0;
    this.items = []
  }

}

export class DeliveryTbsReportClass {
  _id: string;
  total_brt_kbn: number;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  count: number;
  value: ValueDeliveryTbsReportClass[];
  constructor() {
    this._id = '';
    this.total_brt_kbn = 0;
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0
    this.count = 0;
    this.value = [];
  }
}

class itemsDeliveryTbsClass {
  _id: string;
  no_spb: string;
  spb_kbn: string;
  ve_id: string;
  brt_tot_kbn: string;
  brt_nto_1: number;
  brt_nto_2: number;
  id_pks: number;
  tgl_panen: number;
  tgl_msk_pbk: Date;
  sort_kg:  number;
  sort_pr: number
  constructor() {
    this._id = '';
    this.no_spb = '';
    this.spb_kbn = '';
    this.ve_id = '';
    this.brt_tot_kbn = '';
    this.brt_nto_1 = 0;
    this.brt_nto_2 = 0;
    this.id_pks = 0;
    this.tgl_panen = 0;
    this.tgl_msk_pbk = new Date();
    this.sort_kg = 0;
    this.sort_pr = 0;
  }
}

export class ValueDeliveryTbsClass {
  id: string;
  year: number;
  month: number;
  divisi: string;
  tot_brt_kbn: number;
  tot_brt_nto_1: number;
  tot_brt_nto_2: number;
  tot_sort_kg: number;
  avg_sort_pr: number;
  count:  number;
  items: itemsDeliveryTbsClass[];
  constructor() {
    this.id = '';
    this.year = 0;
    this.month = 0;
    this.divisi = '';
    this.tot_brt_kbn = 0;
    this.tot_brt_nto_1 = 0;
    this.tot_brt_nto_2 = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.count = 0;
    this.items = [];
  }

}

export class MonthlyDeliveryClass {
  _id: string;
  total_brt_kbn: number;
  total_brt_nto_1: number;
  total_sort_kg: number;
  tot_brt_nto_2: number;
  count: number;
  value: ValueDeliveryTbsClass[];
  constructor() {
    this._id = '';
    this.total_brt_kbn = 0;
    this.total_brt_nto_1 = 0;
    this.total_sort_kg = 0;
    this.tot_brt_nto_2 = 0;
    this.count = 0;
    this.value = [];
  }
}


