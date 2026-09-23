import {CompanySelectedClass, CurrDateClass} from '../../my-app.class';

export class LoadingGridClass {
   grid1: boolean = false;
   grid2: boolean = false;
   grid3: boolean = false;
   constructor(_isLoading: boolean) {
    this.grid1 = this.grid2 = this.grid3 = _isLoading;
   }
}


export class curahHujanItemsClass {
  date: Date;
  jumlah: number;
  note: string | undefined;
  constructor(data?: any) {
    this.date = data?.date ? new Date(data.date) : new Date();
    this.jumlah = data?.jumlah ?? 0;
    this.note = data?.note ?? "";
  }
}


export class NewCurahHujanClass {
  _id: string | undefined;
  id: string;
  comp_id: string;
  comp_est: string;
  divisi: string;
  last_updt: Date | undefined;
  tahun: number | undefined;
  bulan: number | undefined;
  tot_curah: number;
  tot_hari: number;
  curah_hujan: curahHujanItemsClass[];
  constructor(_defCompany: CompanySelectedClass, _currDate: CurrDateClass) {
    // let id = _defCompany?.id ?? "";
    this._id = undefined;
    this.id = `${_defCompany.id}${_currDate.yearMonthStr}`;
    this.comp_id = _defCompany.comp_id ?? "";
    this.comp_est = _defCompany.comp_est ?? "";
    this.divisi = _defCompany.divisi ?? "";
    this.last_updt = new Date();
    this.tahun = _currDate.year;
    this.bulan = _currDate.month;
    this.tot_curah = 0;
    this.tot_hari = 0;
    this.curah_hujan = [];
  }
}

class MonthlyCurahHujanClass {
  _id: string | undefined;
  bulan: number;
  month_str: string | undefined;
  tot_hari: number;
  tot_curah: number;
  constructor(data?: any) {
    this._id = data?._id ?? undefined;
    this.bulan = data?.bulan ?? 0;
    this.month_str = data?.month_str ?? '';
    this.tot_hari = data?.tot_hari ?? 0;
    this.tot_curah = data?.tot_curah ?? 0;
  }
}

export class NewSummaryCurahHujanClass {
  _id: number;
  id: string | undefined;
  total_curah: number;
  total_hari: number;
  monthly: MonthlyCurahHujanClass[];

  constructor(data?: any) {
    this._id = data?._id ?? new Date().getFullYear();
    this.id = data?.id ?? '';
    this.total_curah = data?.total_curah ?? 0;
    this.total_hari = data?.total_hari ?? 0;
    this.monthly = [];
  }
}
