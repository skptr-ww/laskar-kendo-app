import {TableViewDetailClass} from '../../my-app.class';

export class storageClass {
  id: string; //id storage
  note: string;
  stok: number;
  alb: number;
  air: number;

  constructor(id?: string) {
    this.id = id ?? "1";
    this.note = "";
    this.stok = 0;
    this.alb = 0;
    this.air = 0;
  }
}

export class CpoClass {
  total_stok: number;
  tgl_entry: Date;
  storage: storageClass[];
  sales: number;
  note: string;
  constructor() {
    this.total_stok = 0;
    this.tgl_entry = new Date();
    this.sales = 0;
    this.storage = [];
    this.note = "";
  }
}

export class PkClass {
  pk_prod: number;
  pk_rend: number;
  pk_stok: number;
  kot: number;
  air: number;
  tgl_entry: Date;
  sales: number;
  note: string;
  constructor() {
    this.pk_prod = 0;
    this.pk_rend = 0;
    this.pk_stok = 0;
    this.kot = 0;
    this.air = 0;
    this.tgl_entry = new Date();
    this.sales = 0;
    this.note = "";
  }
}

export class prosesPksOlahClass {
  id: number;
  start: Date;
  end: Date;
  note: string;
  constructor(_date?: Date) {
    this.id = 0;
    this.start = new Date(_date ?? new Date());
    this.end = new Date(_date ?? new Date());
    this.note = "";
  }
}

export class PksOlahClass {
  _id: string;
  id: string;
  tgl: Date;
  tgl_str: string;
  tbs_prev: number;
  tbs_trma: number;
  tbs_olah: number;
  tbs_sisa: number;
  cpo_prod: number;
  cpo_rend: number;
  alb_prod: number;
  air_prod: number;
  proses: prosesPksOlahClass[];
  cpo: CpoClass;
  pk: PkClass;
  note: string;
  tgl_entry: Date;
  constructor() {
    this._id = "";
    this.id = "";
    this.tgl = new Date();
    this.tgl_str = "";
    this.tbs_prev = 0;
    this.tbs_trma = 0;
    this.tbs_olah = 0;
    this.tbs_sisa = 0;
    this.cpo_prod = 0;
    this.cpo_rend = 0;
    this.alb_prod = 0;
    this.air_prod = 0;
    this.proses = [];
    this.cpo = new CpoClass();
    this.pk = new PkClass();
    this.note = "";
    this.tgl_entry = new Date();
  }
}


export class SummaryPksOlahClass {
  _id: string;
  total_tbs_prev: number;
  total_tbs_olah: number;
  total_tbs_trma: number;
  total_cpo_prod: number;
  avg_cpo_rend_pr: number;
  avg_alb_prod_pr: number;
  avg_air_prod_pr: number;
  total_cpo_stok: number;
  total_pk_prod: number;
  total_pk_stok: number;
  avg_pk_rend_pr: number;
  total_sales_cpo: number;
  total_sales_pk: number;
  items: itemsListPksOlahClass[];

  constructor() {
    this._id = "";
    this.total_tbs_prev = 0;
    this.total_tbs_olah = 0;
    this.total_tbs_trma = 0;
    this.total_cpo_prod = 0;
    this.avg_cpo_rend_pr = 0;
    this.avg_alb_prod_pr = 0;
    this.avg_air_prod_pr = 0;
    this.total_cpo_stok = 0;
    this.total_pk_prod = 0;
    this.total_pk_stok = 0;
    this.avg_pk_rend_pr = 0;
    this.total_sales_cpo = 0;
    this.total_sales_pk = 0;
    this.items = [];
  }
}
export class itemsListPksOlahClass {
  _id: string;
  id: string;
  tgl: Date;
  tgl_str: string;
  tbs_prev: number;
  tbs_trma: number;
  tbs_olah: number;
  cpo_prod: number;
  cpo_rend: number;
  alb_prod: number;
  air_prod: number;
  cpo_stok: number;
  pk_prod: number;
  pk_rend: number;
  pk_stok: number;
  sales_cpo: number;
  sales_pk: number;

  constructor() {
    this._id = "";
    this.id = "";
    this.tgl = new Date();
    this.tgl_str = "";
    this.tbs_prev = 0;
    this.tbs_trma = 0;
    this.tbs_olah = 0;
    this.cpo_prod = 0;
    this.cpo_rend = 0;
    this.alb_prod = 0;
    this.air_prod = 0;
    this.cpo_stok = 0;
    this.pk_prod = 0;
    this.pk_rend = 0;
    this.pk_stok = 0;
    this.sales_cpo = 0;
    this.sales_pk = 0;
  }
}



export function CreateTableListPksOlah(): TableViewDetailClass[] {
  return [
    {header: "No", field: "no", width: 50, type: "number", textAlign: "text-center", widthCol: 60, footer_field: "TOTAL", disable: false, toolTip: "no urut", edit: false, filterable: false},
    {header: "Tgl Olah", field: "tgl_str", width: 120, type: "date", textAlign: "text-center", widthCol: 120, footer_field: "", disable: false, toolTip: "tanggal olah pks", edit: false, filterable: false},
    {header: "TBS Loading", field: "tbs_prev", width: 120, type: "number", textAlign: "text-right", widthCol: 120, footer_field: "total_tbs_prev", disable: false, toolTip: "tbs sebelumnya", edit: false, filterable: false},
    {header: "TBS Olah", field: "tbs_olah", width: 120, type: "number", textAlign: "text-right", widthCol: 120, footer_field: "total_tbs_olah", disable: false, toolTip: "tbs olah", edit: false, filterable: false},
    {header: "CPO Prod", field: "cpo_prod", width: 120, type: "number", textAlign: "text-right", widthCol: 120, footer_field: "total_cpo_prod", disable: false, toolTip: "produsi cpo", edit: false, filterable: false},
    {header: "CPO Prod", field: "cpo_prod", width: 120, type: "number", textAlign: "text-right", widthCol: 120, footer_field: "total_cpo_prod", disable: false, toolTip: "produsi cpo", edit: false, filterable: false},


  ]
}
