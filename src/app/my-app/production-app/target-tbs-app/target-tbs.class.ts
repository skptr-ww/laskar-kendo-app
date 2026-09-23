



export class RealItemsClass {
  total_brt_nto1: Number;
  total_sort_kg: Number;
  avg_sort_pr: Number;
  total_brt_nto2: Number;
  constructor() {
    this.total_brt_nto1 = 0;
    this.total_sort_kg = 0;
    this.avg_sort_pr = 0;
    this.total_brt_nto2 = 0;
  }
}

export class TargetTbsClass {
  _id: string;
  id: string;
  divisi: string;
  year: number;
  month: number;
  month_str: string;
  trgt: number;
  real: RealItemsClass
  constructor() {
    this._id = "";
    this.id = "";
    this.divisi= "gms"
    this.year = 0;
    this.month = 0;
    this.month_str = "";
    this.trgt = 0;
    this.real = new RealItemsClass();
  }
}


