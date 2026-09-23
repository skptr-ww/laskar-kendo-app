import { Injectable } from '@angular/core';
import {CompanyClass, CompanySelectedClass, CurrDateClass} from '../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CurahHujanService {
  get listYearSelected(): ListYearCurahHujanClass[] {
    return this._listYearSelected;
  }

  set listYearSelected(value: ListYearCurahHujanClass[]) {
    this._listYearSelected = value;
  }

  get actionSection(): SectionClass {return this._actionSection;}
  set actionSection(value: SectionClass) {this._actionSection = value;}
  get listMonthlyCurahHujan(): MonthlyCurahHujanClass[] {return this._listMonthlyCurahHujan;}
  set listMonthlyCurahHujan(value: MonthlyCurahHujanClass[]) {this._listMonthlyCurahHujan = value;}
  get listYearCurahHujan(): YearCurahHujanClass[] {return this._listYearCurahHujan;}
  set listYearCurahHujan(value: YearCurahHujanClass[]) {this._listYearCurahHujan = value;}
  get currDate(): CurrDateClass {return this._currDate;}
  set currDate(value: CurrDateClass) {this._currDate = value;}
  get listCurahHujan(): CurahHujanClass[] {return this._listCurahHujan;}
  set listCurahHujan(value: CurahHujanClass[]) {this._listCurahHujan = value;}

  private _listYearSelected: ListYearCurahHujanClass[] = [];
  private _listYearCurahHujan: YearCurahHujanClass[] = [];
  private _currDate: CurrDateClass;
  private _listCurahHujan: CurahHujanClass[] = [];
  private _listMonthlyCurahHujan: MonthlyCurahHujanClass[] = [];
  private _actionSection: SectionClass = new SectionClass();


  constructor(
    private http: HttpClient
  ) {
    this._listYearSelected = [];
    this._listCurahHujan = new Array(new CurahHujanClass());
    this._currDate = new CurrDateClass(new Date());
  }

  GetYearCurahHujan(param: any) {
    const url = '/myCrude/get-year-curah-hujan';
    // console.log('url year curah hujan', url, param);
    return this.http.post<YearCurahHujanClass[]>(url, param, {}).pipe(
      tap((value: YearCurahHujanClass[]) => {
        if(value.length > 0) {
          value.forEach(element => {
            this._listYearSelected.push({
              _id: element.year,
              isSelected: false,
              isToggleable: false
            });
          });
          this._listYearSelected[0].isSelected = true;
        }
        // console.log('value of year curah hujan', value);
        return value;
      })
    )
  }

  GetMonthlyCurahHujan(param: any) {
    const url = '/myCrude/get-monthly-curah-hujan';
    // console.log('url refresh curah hujan', url, param);
    return this.http.post<MonthlyCurahHujanClass[]>(url, param, {}).pipe(
      tap((value: MonthlyCurahHujanClass[]) => {
        // console.log('value of monthly curah hujan', value);
        return value;
      })
    )
  }

  GetDailyCurahHujan(param: any) {
    const url = '/myCrude/get-daily-curah-hujan';
    // console.log('url daily curah hujan', url, param);
    return this.http.post<ItemsCurahHujan[]>(url, param, {}).pipe(
      tap((value: ItemsCurahHujan[]) => {
        // console.log('value of daily curah hujan', value);
      })
    )
  }

  InsertCurahHujan(param: any) {
    const url = '/myApp/insert-one';
    // console.log('url insert curah hujan', url, param);
    return this.http.put(url, param, {}).pipe(
      tap((value: any) => {
        // console.log('value of insert curah hujan', value);
        return value;
      })
    )
  }

  DeleteCurahHujan(param: any) {
    const url = `/myApp/delete-one/${param.collectionName}/${param._id}`;
    // console.log('url delete curah hujan', url, param);
    return this.http.delete(url).pipe(
      tap((value: any) => {
        // console.log('value of delete curah hujan', value);
        return value;
      })
    )
  }

  UpdateCurahHujan(param: any) {
    const url = '/myApp/update-one';
    // console.log('url update curah hujan', url, param);
    return this.http.put(url, param, {}).pipe(
      tap((value: any) => {
        // console.log('value of update curah hujan', value);
        return value;
      })
    )
  }
}

class ListYearCurahHujanClass {
  _id: number; // Year
  isSelected: boolean;
  isToggleable: boolean
  constructor() {
    this._id = new Date().getFullYear();
    this.isSelected = false;
    this.isToggleable = false;
  }
}


class YearCurahHujanClass{
  year: number;
  total_jumlah: number
  count: number;
  constructor() {
    this.year = 0;
    this.total_jumlah = 0;
    this.count = 0;
  }
}

class MonthlyCurahHujanClass {
  year: number;
  month: number;
  tot_jumlah: number;
  tot_count: number;
  constructor() {
    this.year = 0;
    this.month = 0;
    this.tot_jumlah = 0;
    this.tot_count = 0;
  }
}

export class ItemsCurahHujan {
  _id: string;
  date: Date;
  hari: number;
  jumlah: number;
  note: string;
  constructor() {
    this._id = "";
    this.date = new Date();
    this.hari = 0;
    this.jumlah = 0;
    this.note = ""
  }
}

class MonthItems {
  month: number;
  tot_jumlah: number;
  count: number;
  items: ItemsCurahHujan[];
  constructor() {
    this.month = 0;
    this.tot_jumlah = 0;
    this.count = 0;
    this.items = [];
  }
}

class CurahHujanClass {
  year: number;
  total_jumlah: number;
  total_count: number;
  month: MonthItems[];
  constructor() {
    this.year = 0;
    this.total_jumlah = 0;
    this.total_count = 0;
    this.month = [];
  }
}

class ActionSectionClass {
  isOPen: boolean;
  isClose: boolean;
  constructor() {
    this.isOPen = false;
    this.isClose = false;
  }
}

class SectionClass {
  yearly: ActionSectionClass;
  monthly: ActionSectionClass;
  daily: ActionSectionClass;
  constructor() {
    this.yearly = new ActionSectionClass();
    this.monthly = new ActionSectionClass();
    this.daily = new ActionSectionClass();
  }
}
