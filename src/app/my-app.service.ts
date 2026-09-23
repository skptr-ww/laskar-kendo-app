import { Injectable } from '@angular/core';
import {DatabasesClass, CompanyClass, MyUsersClass, PopUpMessageClass, CompanySelectedClass} from './my-app.class';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})

export class MyAppService {
  get defCompany(): CompanySelectedClass {return this._defCompany;}
  set defCompany(value: CompanySelectedClass) {this._defCompany = value;}
  get databases(): DatabasesClass {return this._databases;}
  set databases(value: DatabasesClass) {this._databases = value;}get company(): CompanyClass {return this._company;}
  set company(value: CompanyClass) {this._company = value;}
  get myUsers(): MyUsersClass {return this._myUsers;}
  set myUsers(value: MyUsersClass) {this._myUsers = value;}
  get isLoading(): boolean {return this._isLoading;}
  set isLoading(value: boolean) {this._isLoading = value;}
  get toastMsg(): PopUpMessageClass {return this._toastMsg;}
  set toastMsg(value: PopUpMessageClass) {this._toastMsg = value;}

  get isMobile(): boolean {
    this._isMobile = window.innerWidth <= 480;
    return this._isMobile;}


  private _databases: DatabasesClass;
  private _company: CompanyClass;
  private _myUsers: MyUsersClass;
  private _isLoading: boolean;
  private _toastMsg: PopUpMessageClass = new PopUpMessageClass();
  private _defCompany: CompanySelectedClass = new CompanySelectedClass();
  private _maxDate: Date = new Date();
  private _isMobile: boolean = false;

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    this._databases = new DatabasesClass();
    this._company = new CompanyClass();
    this._myUsers = new MyUsersClass();
    this._isLoading = false;
    this._maxDate =  new Date(new Date().getFullYear(), 11, 31);
    this._isLoading = true;
    this.GetCompany().subscribe({
      next: (value: any) => {
        this._company = value;
        this.defCompany.setSelected(this.company, "GME", "gms");
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        this._isLoading = false;
        console.log('complete loading comapny ------');
      }
    })

  }

  get CekUser(): boolean {
    if(this._myUsers._id) {
      return true;
    } else {
      console.log('user not found');
      if(this._myUsers.username !== 'skptr') {
        this.router.navigate(['/login']);
      }
      return false;
    }
  }


  get maxDate(): Date {
    const date = new Date();

    this._maxDate = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,    // hari terakhir bulan
      23,   // jam 23
      0,    // menit 0
      0,    // detik 0
      0     // millisec 0

    );
    return this._maxDate;
  }


  public GetCompany() {
    let param = {
      collectionName: 'options',
      query: {tag: 'company', comp_id: "LSK-01"}
    }
    return this.http.post('/myApp/find-by-query', param, {}).pipe(
      map((value: any) => {
        if (value) {
          this._company = value;
          return value;
        } else {
          return new CompanyClass()
        }
      })
    )
  }

  public GetFormatDateToString(date: Date) {
    const day = String(date.getDate()).padStart(2, '0');
    // getMonth() is zero-based, so we add 1
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    // console.log(day, month, year, `${day}${month}${year}`);
    return `${day}${month}${year}`;
  }

  SaveData(param: any):Observable<any> {
    return this.http.put('/myApp/insert-one', param, {}).pipe(
      map((value:any) => {
          return value;
        }
      )
    );
  }

  UpdataData(param: any) {
    return this.http.put('/myApp/update-one', param, {}).pipe(
      map((value: any) => {
          return value;
        }
      )
    )
  }

  DeleteData(param: any): Observable<any> {
    return this.http.delete('/myApp/delete-one/' + param.collectionName + "/" + param._id, {params: param}).pipe(
      map((value: any) => {
          return value;
        }
      )
    )
  }


  FindQuery(param: any):Observable<any> {
    return this.http.post('/myApp/find-query', param, {}).pipe(
      map((value:any) => {
          return value;
        }
      )
    );
  }

  FindByQuery(param: any):Observable<any> {
    return this.http.post('/myApp/find-by-query', param, {}).pipe(
      map((value:any) => {
          return value;
        }
      )
    );
  }

  IsLoading(options: 'off' | 'on') {
    switch (options) {
      case 'on':
        this._isLoading = true;
        break;
      case 'off':
        setTimeout(() => {this._isLoading = false;}, 500);
        break;
    }
  }

  public  GetSupplierByProduct(_prod: string): Observable<any> {
    const url = '/myCrude/get-supplier-phk-tiga-by-product/' + _prod;
    return this.http.get(url).pipe(
      map((data:any) => {
        return data;
      })
    )
  }

  get OptionProduct():Observable<any> {
    return this.http.post('myApp/find-by-query', {
      collectionName: "options",
      query: {
        tag: 'product'
      }
    }).pipe(
      map((value: any) => {
        console.log('OPtions Product', value)
        return value;
      })
    )
  }





}
