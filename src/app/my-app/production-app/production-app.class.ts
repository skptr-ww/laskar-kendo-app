class DivisiOptionsClass {
  label: string;
  value: string;
  panen: number;
  muat: number;
  pruning: number;
  constructor() {
    this.label = 'Gunung Makmur Tiga';
    this.value = 'gmt';
    this.panen = 200;
    this.muat = 30;
    this.pruning = 5000;
  }
}

export class DailyPanenClass {
  _id: string;
  tgl_panen: string;
  tgl_str: string;
  tot_jjg: number;
  bjr_rata: number;
  tot_brt: number;
  size: number;
  items: ItemsPemanenClass[];
  constructor() {
    this._id = '';
    this.tgl_panen = '';
    this.tgl_str = '';
    this.tot_jjg = 0;
    this.bjr_rata = 0;
    this.tot_brt = 0;
    this.size = 0;
    this.items = [];
  }
}

class ItemsPemanenClass {
  _id: string;
  id_blok: string;
  blok: string;
  nm_pn: string;
  mdr_pn: string;
  bjr: number;
  jml_jjg: number;
  kg_brt: number;
  constructor() {
    this._id = '';
    this.id_blok = '';
    this.blok = '';
    this.nm_pn = '';
    this.mdr_pn = '';
    this.bjr = 0;
    this.jml_jjg = 0;
    this.kg_brt = 0;

  }
}

class NewItemsSummaryDailyPanen {
  id_blok: string;
  blok: string;
  ha_pn: number;
  ha_area: number;
  ha_tnm: number;
  tot_pmn: number;
  tot_brt: number;
  tot_jjg: number;
  tot_bjr: number;
  constructor() {
    this.id_blok = '';
    this.blok = '';
    this.ha_pn = 0;
    this.ha_area = 0;
    this.ha_tnm = 0;
    this.tot_pmn = 0;
    this.tot_brt = 0;
    this.tot_jjg = 0;
    this.tot_bjr = 0;
  }

}

export class NewSummaryDailyPanenClass {
  _id: any;
  id: string;
  company: {
    _id: string,
    id: string,
    est: string,
    divisi: string
  };
  tgl_str: string;
  month_year_str: string;
  year: number;
  month: number;
  tgl_pn: Date;
  total_ha_pn: number;
  total_ha_area: number;
  total_ha_tnm: number;
  total_pmn: number;
  total_bjr: number;
  total_jjg: number;
  total_brt: number;
  items: NewItemsSummaryDailyPanen[];
  constructor() {
    this._id = null;
    this.id = '';
    this.company = {
      _id: '',
      id: '',
      est: '',
      divisi: ''
    };
    this.tgl_str = '';
    this.month_year_str = '';
    this.year = 0;
    this.month = 0;
    this.tgl_pn = new Date();
    this.total_ha_pn = 0;
    this.total_ha_area = 0;
    this.total_ha_tnm = 0;
    this.total_pmn = 0;
    this.total_bjr = 0;
    this.total_jjg = 0;
    this.total_brt = 0;
    this.items = [];
  }
}

export class DailyPanenSummaryClass {
  _id: any;
  id: string;
  id_blok: string;
  blok: string;
  ha_area: number;
  ha_pn: number;
  tgl_pn: Date;
  tgl_str: string;
  tot_brt: number;
  tot_jjg: number;
  avg_bjr: number;
  tot_pmn: number;
  constructor() {
    this._id = null;
    this.id = '';
    this.id_blok = '';
    this.blok = '';
    this.ha_area = 0;
    this.ha_pn = 0;
    this.tgl_pn = new Date();
    this.tgl_str = '';
    this.tot_brt = 0;
    this.tot_jjg = 0;
    this.avg_bjr = 0;
    this.tot_pmn = 0;
  }
}

class ItemsSummaryClass {
  _id: string;
  tgl_pn: string;
  tgl_str: string;
  tot_jjg: number;
  tot_brt: number;
  jml_org: number;
  bjr_rata: number;
  items: ItemsPemanenClass[];
  constructor() {
    this._id = '';
    this.tgl_pn = '';
    this.tgl_str = '';
    this.tot_jjg = 0;
    this.tot_brt = 0;
    this.jml_org = 0;
    this.bjr_rata = 0;
    this.items = [];
  }

}

export class HaStatementClass {
  _id: string;
  id: null;
  comp_id: null;
  comp_est: null;
  divisi: null;
  tot_ha_area: number;
  tot_ha_tnm: number;
  tot_pkk: number;
  ha_stmnt: HaStatement[];

  constructor() {
    this._id = '';
    this.id = null;
    this.comp_id = null;
    this.comp_est = null;
    this.divisi = null;
    this.tot_ha_area = 0;
    this.tot_ha_tnm = 0;
    this.tot_pkk = 0;
    this.ha_stmnt = [];
  }
}


export class HaStatement {
  _id: string;
  id: any;
  comp_id: any;
  com_est: any;
  divisi: any;
  id_blok: any;
  blok: any;
  ha_area: number;
  ha_tnm: number;
  jakon: number;
  jalut: number;
  japring: number;
  japrod: number;
  sph: number;
  pkk: number;
  pks: number;
  rawa: number;
  rumah: number;
  thn_tnm: number;
  mat: string;

  constructor() {
    this._id = '';
    this.id = '';
    this.comp_id = '';
    this.com_est = '';
    this.divisi = '';
    this.id_blok = '';
    this.blok = '';
    this.ha_area = 0;
    this.ha_tnm = 0;
    this.jakon = 0;
    this.jalut = 0;
    this.japring = 0;
    this.japrod = 0;
    this.sph = 0;
    this.pkk = 0;
    this.pks = 0;
    this.rawa = 0;
    this.rumah = 0;
    this.thn_tnm = 0;
    this.mat = '';
  }
}

export class ListPemanenClass {
  _id: any;
  comp_id: string;
  comp_est: string;
  divisi: string;
  nama: string;
  hp: string;
  nm_id: string;
  no_hp: string;
  constructor() {
    this._id = null;
    this.comp_id = '';
    this.comp_est = '';
    this.divisi = '';
    this.nama = '';
    this.hp = '';
    this.nm_id = '';
    this.nama = '';
    this.no_hp = '';
  }
}

export class DataPemanenClass {
  _id: any;
  id: any;
  comp_id: any;
  comp_est: any;
  divisi: any;
  first_name: any;
  last_name: any;
  nm_id: string;
  tgl_lahir: Date;
  no_hp: any;
  no_ktp: any;
  almt: any;
  nm_istri: any
  jml_ank: number;
  note: any;
  constructor(_comp_id: string, _comp_est: string, _divisi: string) {
    this._id = null;
    this.id = `${_comp_id}${_comp_est}${_divisi}`;
    this.comp_id = _comp_id;
    this.comp_est = _comp_est;
    this.divisi = _divisi;
    this.first_name = null;
    this.last_name = null;
    this.nm_id = '';
    this.tgl_lahir = new Date();
    this.no_ktp = '';
    this.no_hp = '';
    this.almt = null;
    this.nm_istri = null;
    this.jml_ank = 0;
  }
}


class ListItemsDailyPanenByMonthYearClass {
  day: number;
  tot_tbs: number;
  tot_pemanen: number;
  tgl_pn: Date
  constructor() {
    this.day = 0;
    this.tot_tbs = 0;
    this.tot_pemanen = 0;
    this.tgl_pn = new Date();
  }
}

export class ListDailyPanenByMonthYearClass {
  _id: any;
  month: number;
  total_tbs: number;
  total_pemanen: number;
  items: ListItemsDailyPanenByMonthYearClass[];
  constructor() {
    this._id = null;
    this.month = new Date().getMonth() + 1;
    this.total_tbs = 0;
    this.total_pemanen = 0;
    this.items = [];
  }
}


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

class PanenKebunClass {
  id_blok: string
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

export class ListDataPksClass {
  id: string;
  index: number;
  nama: string;
  krani_timbang: string;

  constructor() {
    this.id = '';
    this.index = 0;
    this.nama = '';
    this.krani_timbang = 'dsf'
  }
}

class ItemsDeliveryDailyTbsClass {
  _id : string;
  spb_kbn : string;
  no_spb : string;
  tgl_panen : Date;
  tgl_bln_panen : Date;
  tgl_mas : string;
  tgl_bln_mas : string;
  ve_id : string;
  brt_tot_kbn : number;
  brt_nto : number;
  sort_kg : number;
  constructor() {
    this._id = '';
    this.spb_kbn = '';
    this.no_spb = '';
    this.tgl_panen = new Date();
    this.tgl_bln_panen = new Date();
    this.tgl_mas = '';
    this.tgl_bln_mas = '';
    this.ve_id = '';
    this.brt_tot_kbn = 0;
    this.brt_nto = 0;
    this.sort_kg = 0;
  }
}

export class ValueDeliveryDailyTbsClass {
  _id : string;
  tgl_panen : Date;
  id : string;
  tot_brt_kbn : number;
  tot_brt_nto : number;
  tot_sort_kg : number;
  avg_sort_pr : number;
  size : number;
  items: ItemsDeliveryDailyTbsClass[] = [];
  constructor() {
    this._id = '';
    this.tgl_panen = new Date();
    this.id = '';
    this.tot_brt_kbn = 0;
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.size = 0;
  }
}

export class DeliveryDailyTbsClass {
  _id: string;
  total_brt_kbn: number;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  size: number;
  value: ValueDeliveryDailyTbsClass[];
  constructor() {
    this._id = '';
    this.total_brt_kbn = 0;
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.size = 0;
    this.value = [];
  }
}


