import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {CurrDateClass} from '../my-app.class';

// @Injectable({
//   providedIn: 'root',
// })
@Injectable()
export class DashboardService {
  get isDailyByDivisiMonthYear(): boolean {return this._isDailyByDivisiMonthYear;}
  set isDailyByDivisiMonthYear(value: boolean) {this._isDailyByDivisiMonthYear = value;}
  get currDate(): CurrDateClass {return this._currDate;}
  set currDate(value: CurrDateClass) {this._currDate = value;}


  private _currDate: CurrDateClass = new CurrDateClass(new Date(), true);
  private _isDailyByDivisiMonthYear: boolean = false;

  constructor(
    private http: HttpClient) {

  }

  public RefreshDataSummaryDivisiByMonthYear(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-summary-divisi-by-month-year', param, {})
  }

  public RefreshDataSummaryPihakKeTigaByMonthYear(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-summary-phk-tiga-by-month-year', param, {})
  }

  public RefreshDataSummaryPihakKeTigaByDayMonthYear(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-summary-tbs-phk-tiga-by-day-month-year', param, {})
  }

  public RefreshSummaryTbsByDivisiByDayMonthYear(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-summary-tbs-by-divisi-by-day-month-year', param, {})
  }

  public RefreshAvgTbsPihakKeTiga(param: any): Observable<any> {
    return this.http.post('/mainDashboard/get-avg-tbs-msk-phk-tiga', param, {})
  }

}
