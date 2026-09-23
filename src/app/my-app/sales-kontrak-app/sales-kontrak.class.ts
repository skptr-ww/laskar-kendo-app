
class jbtanClass {
  nama: string;
  jabatan: string;
  constructor() {
    this.nama = "";
    this.jabatan = "";
  }
}





export class SalesDeliveryClass {
  no_kon: string;
  id_supp: string;
  nm_supp: string;
  total_kg_nto: number;
  items: ItemsSalesDeliveryClass[];
  constructor() {
    this.no_kon = "";
    this.id_supp = "";
    this.nm_supp = "";
    this.total_kg_nto = 0;
    this.items = [];
  }
}


export class ItemsSalesDeliveryClass {
  _id: any;
  no_kon: string;
  id_supp?:  string;
  nm_supp?: string ;
  tgl_kon: Date | string;
  tgl_delivery: Date | string;
  no_srt_jln: string;
  jml_kon_kg: number;
  day?: number;
  no_do: number;
  trnspt: string;
  jam_klr: Date | string;
  jam_msk: Date | string;
  kg_klr: number;
  kg_msk: number;
  kg_nto: number;
  no_sgl: string;
  air: number;
  alb: number;
  ve_id: string;
  drv_nm: string;

  constructor() {
    this._id = null;
    this.no_kon = "";
    this.id_supp = "";
    this.nm_supp = "";
    this.tgl_kon = new Date();
    this.tgl_delivery = new Date();
    this.no_srt_jln = "",
    this.jml_kon_kg = 0;
    this.day = 0;
    this.no_do = 0;
    this.trnspt = "";
    this.jam_klr = new Date();
    this.jam_msk = new Date();
    this.kg_klr = 0;
    this.kg_msk = 0;
    this.kg_nto = 0;
    this.no_sgl = "";
    this.air = 0;
    this.alb = 0;
    this.ve_id = "";
    this.drv_nm = ""
  }
}

/**
 * new Class Kontrak Sales
 */
export class SalesKontrakClass {
  _id: any;
  id: string;
  prod: string;
  id_supp: any;
  nm_supp: any;
  hrg: number;
  in_ex: any;
  jml: number;
  mutu: string;
  no_kon: string;
  ppn_pr: number;
  ppn_rp: number;
  said: string;
  tgl_kon: Date;
  total: 0;
  delivery_items: SalesDeliveryItemsClass[];
  sisa: number;
  terkirim: 0;
  constructor() {
    this._id = null;
    this.id = "";
    this.prod = "Cpo";
    this.id_supp = null;
    this.nm_supp = null;
    this.hrg = 0;
    this.in_ex = null;
    this.jml = 0;
    this.mutu = '';
    this.no_kon = "";
    this.ppn_pr = 0;
    this.ppn_rp = 0;
    this.said = "";
    this.tgl_kon = new Date();
    this.total = 0;
    this.delivery_items = [];
    this.sisa = -1;
    this.terkirim = 0;
  }
}

export class SalesDeliveryItemsClass {
  tgl_delivery: Date | string;
  no_srt_jln: string;
  jml_kon_kg: number;
  day: number;
  no_do: number;
  trnspt: string;
  jam_klr: Date | string;
  jam_msk: Date | string;
  kg_klr: number;
  kg_msk: number;
  kg_nto: number;
  no_sgl: string;
  air: number;
  alb: number;
  ve_id: string;
  drv_nm: string;

  constructor() {
    this.tgl_delivery = new Date();
    this.no_srt_jln = "",
      this.jml_kon_kg = 0;
    this.day = 0;
    this.no_do = 0;
    this.trnspt = "";
    this.jam_klr = new Date();
    this.jam_msk = new Date();
    this.kg_klr = 0;
    this.kg_msk = 0;
    this.kg_nto = 0;
    this.no_sgl = "";
    this.air = 0;
    this.alb = 0;
    this.ve_id = "";
    this.drv_nm = ""
  }
}


export class SummarySales {
  jumlah_kg: number;
  total_rp: number;
  ppn_rp: number;
  total_ppn: number;
  constructor() {
    this.jumlah_kg = 0;
    this.total_rp = 0;
    this.ppn_rp = 0;
    this.total_ppn = 0;
  }

  public getSummary(data: SalesKontrakClass[]): SummarySales {
    const summary = new SummarySales();
    data.forEach(element => {
      summary.jumlah_kg += element.jml;
      summary.total_rp += element.hrg * element.jml;
      summary.ppn_rp += element.ppn_rp;
    })
    summary.total_ppn = summary.total_rp +  summary.ppn_rp
    return summary;
  }
}
