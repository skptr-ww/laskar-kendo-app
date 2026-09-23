

export class DailyPanenSummaryTbsClass {
  _id : string;
  id : string;
  tgl_str : string;
  tgl_pn : Date;
  id_blok : string;
  tot_brt : number;
  tot_pmn : number;
  ha_pn : number;
  blok : string;
  avg_bjr : number;
  tot_jjg : number;
  ha_area : number;
  constructor() {
    this._id = '';
    this.id = '';
    this.tgl_str = '';
    this.tgl_pn = new Date();
    this.id_blok = '';
    this.tot_brt = 0;
    this.tot_pmn = 0;
    this.ha_pn = 0;
    this.blok = '';
    this.avg_bjr = 0;
    this.tot_jjg = 0;
    this.ha_area = 0;
  }
}

export class SummaryDailyPanenSummaryTbsClass {
  _id: string;
  month: number;
  tgl_panen: Date;
  total_ha_panen: number;
  total_pmn : number;
  avg_bjr: number;
  total_brt: number;
  items : DailyPanenSummaryTbsClass[];
   constructor() {
    this._id = '';
    this.month = 0;
    this.tgl_panen = new Date();
    this.total_ha_panen = 0;
    this.total_pmn  = 0;
    this.avg_bjr = 0;
    this.total_brt = 0;
    this.items  = [];
  }
}

export class OptionsGridClass {
  key: number[];
  dataSelected: any;
  rowKey: number;
  constructor() {
    this.key = [];
    this.dataSelected = [];
    this.rowKey = 0;
  }

}
