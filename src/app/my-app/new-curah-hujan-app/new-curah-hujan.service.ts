import { Injectable } from '@angular/core';
import {CompanySelectedClass, CurrDateClass} from '../../my-app.class';
import {Observable, tap} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {NewSummaryCurahHujanClass} from './new-curah-hujan.class';

@Injectable()
export class NewCurahHujanService {
  get listSummaryNewCurahHujan(): NewSummaryCurahHujanClass[] {return this._listSummaryNewCurahHujan;}
  set listSummaryNewCurahHujan(value: NewSummaryCurahHujanClass[]) {this._listSummaryNewCurahHujan = value;}
  // get defCompany(): CompanySelectedClass {return this._defCompany;}
  // set defCompany(value: CompanySelectedClass) {this._defCompany = value;}
  get currDate(): CurrDateClass {return this._currDate;}
  set currDate(value: CurrDateClass) {this._currDate = value;}

  // private _defCompany: CompanySelectedClass;
  private _currDate: CurrDateClass;
  private _listSummaryNewCurahHujan: NewSummaryCurahHujanClass[] = []

  constructor(
    private http: HttpClient
  ) {
    this._currDate = new CurrDateClass(new Date());
    // this._defCompany = new CompanySelectedClass();
  }

  SaveUpdateNewCurahHujan(param: any) {
    return this.http.put('/myApp/update-insert-data', param, {}).pipe(
      tap((value: any) => {
        // console.log('value of save new curah hujan', value);
        return value;
      })
    )
  }

  FindCurahHujanBy_id(param: any) {
    return this.http.post<any>('/myApp/find-by-query', param, {}).pipe(
      tap((value: any) => {
        // console.log('value of find curah hujan by id', value);
        return value;
      })
    )
  }


  GetSummaryNewCurahHujan(param: any) {
    //Get Summary
    // const url = `/myCrude/get-summary-curah-hujan/${param.collectionName}/${param.tahun}/${param.divisi}`;
    const url = `/myCrude/get-summary-curah-hujan/${param.collectionName}/${param.id}`;
    // console.log('url SummaryCurahHujan', url, param);
    return this.http.get<any[]>(url).pipe(
      tap((value: any[]) => {
        // console.log('value of summary curah hujan', value);
        return value;
      })
    )
  }

  DeleteCurahHujan(param: any): Observable<any> {
    let url = `/myApp/delete-one/${param.collectionName}/${param._id}`;
    return this.http.delete(url)
  }

}
