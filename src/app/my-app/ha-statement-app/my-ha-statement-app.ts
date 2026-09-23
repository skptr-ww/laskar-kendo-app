import {Component, OnInit} from '@angular/core';
import {DialogTypeClass} from '../dialog-modal-app';
import {MyAppService} from '../../my-app.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {COMPANY_SELECTED} from '../../../assets/options';
import {MyButtonClass, PopUpMessageClass} from '../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-my-ha-statement-app',
  standalone: false,
  templateUrl: './my-ha-statement-app.html',
  styleUrl: './my-ha-statement-app.css',
})
export class MyHaStatementApp implements OnInit{
  public frmHaStatement: FormGroup;
  public indexEst: number = COMPANY_SELECTED.indexEst;
  public indexDiv: number = COMPANY_SELECTED.indexDiv;
  public header: string = 'Ha Statement App';
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  public haStatement: HaStatementClass = new HaStatementClass();
  public selectedTbaleIndex: number[] = [];
  public myButton: MyButtonClass = new MyButtonClass();
  public tableLoading: boolean = false;


  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public myAppService: MyAppService
  ) {
    this.indexEst = myAppService.defCompany.indexEst;
    this.indexDiv = myAppService.defCompany.indexDiv;
    this.frmHaStatement = this.ResetForm(undefined);
    this.frmHaStatement.get('id')?.setValue(myAppService.defCompany.SetId(myAppService.company))
    this.RefreshHaStatement()
  }

  ngOnInit(): void {
    this.myAppService.isLoading = false;
  }

  RefreshHaStatement() {
    this.tableLoading = true;
    this.GetHaStatement().subscribe((value: any) => {
      if (value && value.length > 0) {
        this.haStatement = value[0];
      } else {
        this.haStatement = new HaStatementClass();
        this.haStatement.ha_stmnt = [];
      }
      this.tableLoading = false;
    });
  }

  GetHaStatement(): Observable<any> {
    return this.http.post('/myCrude/get-ha-statement', {
      collectionName: this.myAppService.databases.ha_sttmn,
      filter: {id: this.myAppService.defCompany.SetId(this.myAppService.company)}
    }, {})
  }

  ResetForm(_data?: any): FormGroup {
    this.frmHaStatement = this.fb.group({
      _id: [_data === undefined ? null : _data._id],
      id: [_data === undefined ? this.myAppService.defCompany.SetId(this.myAppService.company) : _data.id, Validators.required],
      comp_id: [_data === undefined ? this.myAppService.company.comp_id : _data.comp_id],
      comp_est: [_data === undefined ? this.myAppService.company.estate[this.indexEst].value : _data.comp_est],
      divisi: [_data === undefined ? this.myAppService.company.estate[this.indexEst].divisi[this.indexDiv].value : _data.divisi, Validators.required],
      id_blok: [_data === undefined ? null : _data.id_blok, Validators.required],
      blok: [_data === undefined ? null : _data.blok, Validators.required],
      ha_area: [_data === undefined ? null : _data.ha_area, Validators.required],
      ha_tnm: [_data === undefined ? 0 : _data.ha_tnm, Validators.required],
      jakon: [_data === undefined ? 0 : _data.jakon, Validators.required],
      jalut: [_data === undefined ? 0 : _data.jalut, Validators.required],
      japring: [_data === undefined ? 0 : _data.japring, Validators.required],
      japrod: [_data === undefined ? 0 : _data.japrod, Validators.required],
      sph: [_data === undefined ? 0 : _data.sph, Validators.required],
      pkk: [_data === undefined ? 0 : _data.pkk, Validators.required],
      rawa: [_data === undefined ? 0 : _data.rawa, Validators.required],
      rumah: [_data === undefined ? 0 : _data.rumah, Validators.required],
      pks: [_data === undefined ? 0 : _data.pks, Validators.required],
      thn_tnm: [_data === undefined ? 0 : _data.thn_tnm, Validators.required],
      mat: [_data === undefined ? null : _data.mat, Validators.required],
      note: [_data === undefined ? null : _data.note],
    })
    return this.frmHaStatement;
  }

  private FindHaStatement(param: any): Observable<any> {
    return this.http.post('/myApp/find-by-query', param, {})
  }

  InputValueChange(event: any, options: 'id_blok' | 'company' | 'divisi') {
    switch (options) {
      case 'id_blok':
        const result: string = this.frmHaStatement.get('id_blok')?.value.padStart(2, '0');
        this.frmHaStatement.get('id_blok')?.setValue(result);
        let _index = this.haStatement.ha_stmnt.findIndex(x => x.id_blok === this.frmHaStatement.get('id_blok')?.value);
        let _data = this.haStatement.ha_stmnt[_index];
        if (_index >= 0) {
          this.FindHaStatement({
            collectionName: this.myAppService.databases.ha_sttmn,
            query: {_id: _data._id}
          }).subscribe((data: any) => {
            this.frmHaStatement = this.ResetForm(data);
            this.myButton.SetUpdate();
            this.myAppService.toastMsg.SetValue('warning', ['Data di ketemukan', 'silahkan Update'], 2000, true)
            this.selectedTbaleIndex = [_index];
          })

        }
        break;
      case 'divisi':
        let _indexDivisi = this.myAppService.company.estate[this.indexEst].divisi.findIndex(x => x.value === this.frmHaStatement.get('divisi')?.value);
        console.log('divisiIndex', _indexDivisi);
        this.indexDiv = _indexDivisi
        this.myAppService.defCompany.indexDiv = _indexDivisi;
        this.myAppService.defCompany.SetId(this.myAppService.company);
        this.ResetForm();
        this.RefreshHaStatement();

        break;
      case 'company':
        this.RefreshHaStatement();
        break;
    }
  }

  private SaveData() {
    this.myAppService.isLoading = true;
    this.http.put('/myApp/insert-one', {
      collectionName: 'lsk-ha-statement',
      document: this.frmHaStatement.value
    }, {}).subscribe({
      next: (value: any) => {
        this.RefreshHaStatement();
        this.myAppService.toastMsg.SetValue('success', ['Save data record done', 'data has been saved'], 2000, true)
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
        console.log('complete');
        this.myAppService.isLoading = false;
      }
    })
  }

  private UpdateData() {
    this.myAppService.isLoading = true;
    this.http.put('/myApp/update-one', {
      collectionName: 'lsk-ha-statement',
      document: this.frmHaStatement.value,
      filter: {_id: this.frmHaStatement.get('_id')?.value}
    }, {}).subscribe({
      next: (value: any) => {
        console.log('update one', value);
        this.RefreshHaStatement();
        this.myAppService.toastMsg.SetValue('success', ['Update record done', 'data has been updated'], 1000, true)
        this.myAppService.isLoading = false;
        setTimeout(
          () => {
            this.myAppService.toastMsg = new PopUpMessageClass();
          }, 1500
        );
      },
      error: error => {
        console.log(error);
      }
    })
  }

  private DeleteData() {
    this.myAppService.isLoading = true;
    this.http.delete('/myApp/delete-one/' + this.myAppService.databases.ha_sttmn + '/' + this.frmHaStatement.get('_id')?.value, {})
      .subscribe({
        next: (value: any) => {
          this.RefreshHaStatement();
          this.myAppService.toastMsg.SetValue('success', ['Delete record done', 'data has been deleted'], 2000, true);
          this.myAppService.isLoading = false;
        },
      })

  }

  OnClickButton(options: 'save' | 'clear' | 'delete' | 'dialogMsg') {
    switch (options) {
      case 'save':
        this.myAppService.isLoading = true;
        if (this.myButton.save.text === 'Save') {
          this.SaveData()
        } else {
          //Update
          this.UpdateData();
        }
        break;
      case 'clear':
        this.myAppService.isLoading = true;
        this.selectedTbaleIndex = [];
        this.myButton = new MyButtonClass();
        this.frmHaStatement = this.ResetForm();
        setTimeout(() => {
          this.myAppService.isLoading = false;
        }, 500)
        break;
      case 'delete':
        this.showDialogModal = new DialogTypeClass('delete', ['Are You Sure .....', 'Delete record, data will be lost forever'], true);
        break;
    }

  }

  OnTableSelected(event: any) {
    this.tableLoading = true;
    this.FindHaStatement({
      collectionName: this.myAppService.databases.ha_sttmn,
      query: {_id: this.haStatement.ha_stmnt[event.selectedRows[0].index]._id}
    }).subscribe((data: any) => {
      this.frmHaStatement = this.ResetForm(data);
      this.myButton.SetUpdate();
      this.tableLoading = false;
    })

  }

  CloseModalDialog(event: any) {
    this.showDialogModal.type = false;
    switch (event) {
      case 'submit':
        this.DeleteData();
        this.frmHaStatement = this.ResetForm();
        this.RefreshHaStatement();
        this.selectedTbaleIndex = [];
        this.myButton = new MyButtonClass();
        break;
      case 'cancel':
    }

  }

}


class HaStatementClass {
  _id: string;
  id: null;
  comp_id: null;
  comp_est: null;
  divisi: null;
  tot_ha_area: number;
  tot_ha_tnm: number;
  tot_pkk: number;
  ha_stmnt: HaStatement[];

  constructor() {
    this._id = '';
    this.id = null;
    this.comp_id = null;
    this.comp_est = null;
    this.divisi = null;
    this.tot_ha_area = 0;
    this.tot_ha_tnm = 0;
    this.tot_pkk = 0;
    this.ha_stmnt = new Array(new HaStatement());
  }
}

class HaStatement {
  _id: string;
  id: any;
  id_blok: any;
  blok: any;
  ha_area: number;
  ha_tnm: number;
  jakon: number;
  jalut: number;
  japring: number;
  japrod: number;
  sph: number;
  pkk: number;
  pks: number;
  rawa: number;
  rumah: number;
  thn_tnm: number;
  mat: string;

  constructor() {
    this._id = '';
    this.id = '';
    this.id_blok = 'sdfsdf';
    this.blok = 'dsfdsfds';
    this.ha_area = 0;
    this.ha_tnm = 0;
    this.jakon = 0;
    this.jalut = 0;
    this.japring = 0;
    this.japrod = 0;
    this.sph = 0;
    this.pkk = 0;
    this.pks = 0;
    this.rawa = 0;
    this.rumah = 0;
    this.thn_tnm = 0;
    this.mat = '';
  }
}
