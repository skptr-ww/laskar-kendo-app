export class TbsPhkTigaClass {
  _id: string;
  id_splr: string;
  nm_splr: string;
  tgl_msk: Date;
  tgl_msk_str: string;
  tgl_str_msk: string;
  tgl_kel: Date;
  tgl_kel_str: string;
  ve_id: string;
  drv_nm: string;
  brt_brto: number;
  brt_tra: number;
  brt_nto: number
  sort_kg: number;
  sort_pr: number;
  no_spb_pks: number;
  no_spb_splr: number;
  pot_wjb: {
    kg: number,
    pr: number,
  };
  pot_air: {
    kg: number,
    pr: number,
  };
  pot_ktrn: {
    kg: number,
    pr: number,
  };
  pot_dll: {
    kg: number,
    pr: number,
  };
  rp_per_kg: number;
  tot_rp: number;
  tgl_bayar: Date | null;
  year: number;
  note: string;

  constructor() {
    this._id = '';
    this.id_splr = '';
    this.nm_splr = '';
    this.tgl_msk = new Date();
    this.tgl_msk_str = '';
    this.tgl_str_msk = '';
    this.tgl_kel = new Date();
    this.tgl_kel_str = '';
    this.ve_id = '';
    this.drv_nm = '';
    this.brt_brto = 0;
    this.brt_tra = 0;
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
    this.no_spb_pks = 0;
    this.no_spb_splr = 0;
    this.pot_wjb = {
      kg: 0,
      pr: 0,
    };
    this.pot_air = {
      kg: 0,
      pr: 0,
    };
    this.pot_ktrn = {
      kg: 0,
      pr: 0,
    }
    this.pot_dll = {
      kg: 0,
      pr: 0,
    }
    this.rp_per_kg = 0;
    this.tot_rp = 0;
    this.tgl_bayar = null;
    this.year = new Date().getFullYear();
    this.note = '';
  }
}

export class TotalTbsPhkTigaClass {
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  constructor(data?: ListPhkKeTigaClass[]) {
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    if(data) {
      data.forEach(element => {
        this.total_brt_nto += element.brt_nto;
        this.total_sort_kg += element.sort_kg;
        this.avg_sort_pr += element.sort_pr;
      });
      this.avg_sort_pr = this.avg_sort_pr / data.length;
    }
  }
}

export class ListPhkKeTigaClass {
  _id: string;
  id_splr: string;
  nm_splr: string;
  tgl_str_msk: string;
  tgl_msk: Date;
  tgl_msk_str: string;
  brt_nto: number;
  sort_kg: number;
  sort_pr: number;
  ve_id: string;
  drv_nm: string;
  constructor() {
    this._id = '';
    this.id_splr = '';
    this.nm_splr = '';
    this.tgl_str_msk = '';
    this.tgl_msk = new Date();
    this.tgl_msk_str = '';
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
    this.ve_id = '';
    this.drv_nm = '';
  }
}

export class ItemsListPhkKeTigaClass {
  no_spb_pks: string;
  no_spb_splr: string;
  nm_splr: string;
  ve_id: string;
  drv_nm: string;
  brt_nto: number;
  sort_kg: number;
  sort_pr: number;
  constructor() {
    this.no_spb_pks = "";
    this.no_spb_splr = "";
    this.nm_splr = "";
    this.ve_id = "";
    this.drv_nm = "";
    this.brt_nto = 0;
    this.sort_kg = 0;
    this.sort_pr = 0;
  }
}

/**
 * Daily pihak tiga delivery tbs
 */

export class listItemsDailyTbsPhkTigaClass {
  no_spb_pks: string;
  no_spb_splr: string;
  id_splr: string;
  nm_splr: string;
  ve_id: string;
  drv_nm: string;
  brt_nto: string;
  sort_kg: number;
  sort_pr: number;
  constructor() {
    this.no_spb_pks = "";
    this.no_spb_splr = "";
    this.id_splr = "";
    this.nm_splr = "";
    this.ve_id = "";
    this.drv_nm = "";
    this.brt_nto = "";
    this.sort_kg = 0;
    this.sort_pr = 0;
  }
}

export class ItemsDailyTbsPhkTigaClass {
  tgl_str_msk: Date;
  // id_splr: string;
  // nm_splr: string;
  tot_brt_nto: number;
  tot_sort_kg: number;
  avg_sort_pr: number;
  tgl_msk: Date;
  size: number;
  items: listItemsDailyTbsPhkTigaClass[];
  constructor() {
    this.tgl_str_msk = new Date();
    // this.id_splr = "";
    // this.nm_splr = "";
    this.tot_brt_nto = 0;
    this.tot_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.tgl_msk = new Date();
    this.size = 0;
    this.items = [];
  }
}

export class DailyTbsPhkTigaClass {
  _id: string;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  total_size: number;
  items: ItemsDailyTbsPhkTigaClass[];
  constructor() {
    this._id = "";
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.total_size = 0;
    this.items = [];
  }
}

/**
 * Monthly pihak tiga delivery tbs
 */

class itemsListMonthlyTbsPhkTigaClass {
  _id : string;
  month_str : string;
  month : number;
  total_brt_nto : number;
  total_sort_kg : number;
  avg_sort_pr : number;
  size : number;
  constructor() {
    this._id = "";
    this.month_str = "";
    this.month = 0;
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.size = 0;
  }
}

export class MonthlyTbsPhkTigaClass {
  _id: string;
  total_brt_nto: number;
  total_sort_kg: number;
  avg_sort_pr: number;
  items: itemsListMonthlyTbsPhkTigaClass[];
  constructor() {
    this._id = "";
    this.total_brt_nto = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.items = [];
  }
}


