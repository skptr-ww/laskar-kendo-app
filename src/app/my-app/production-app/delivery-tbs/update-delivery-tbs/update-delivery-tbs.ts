import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ProductionService} from '../../production.service';
import {DialogTypeClass} from '../../../dialog-modal-app';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MyAppService} from '../../../../my-app.service';
import {CompanySelectedClass, CurrDateClass, MyButtonClass} from '../../../../my-app.class';
import {HttpClient} from '@angular/common/http';
import {
  DeliveryTbsReportClass,
  PanenKebunClass,
  TbsDeliveryClass,
  TotalPanenKebun
} from '../delivery-tbs.class';
import {HaStatementClass, ListDataPksClass} from '../../production-app.class';
import {checkIcon, minusIcon, plusIcon, searchIcon, trashIcon, xIcon} from '@progress/kendo-svg-icons';
import {DropDownFilterSettings} from '@progress/kendo-angular-dropdowns';

@Component({
  selector: 'app-update-delivery-tbs',
  standalone: false,
  templateUrl: './update-delivery-tbs.html',
  styleUrl: './update-delivery-tbs.css',
})
export class UpdateDeliveryTbs {
  @Input() buttonSaveStatus: string = 'Save';
  @Output() buttonSaveStatusChange = new EventEmitter<string>();
  public myButton: MyButtonClass = new MyButtonClass();
  public listHaStatement: HaStatementClass;
  public listDataPks: ListDataPksClass[];
  public netto1: number = 0;
  public indexPksSelected: number = 0;
  public totalPanenKbn: TotalPanenKebun = new TotalPanenKebun();
  public showDialogModal: DialogTypeClass = new DialogTypeClass('delete', ['Hello'], false);
  public listDeliveryTbsReport: DeliveryTbsReportClass;

  constructor(
    public myProdService: ProductionService,
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.listHaStatement = new HaStatementClass();
    this.listDataPks = new Array(new ListDataPksClass());
    this.listDeliveryTbsReport = new DeliveryTbsReportClass();
    this.GetListHaStatement();
    //console.log('frmDelivery', this.myProdService.frmDeliveryTbs.value);
    if (myProdService.frmDeliveryTbs.get('_id')?.value) {
      this.myButton.SetUpdate();
      this.InputValueChange('', 'netto');
      this.UpdateTotalPanenKbn();
    }
  }

  ChangeNoSpb() {
    this.myProdService.frmDeliveryTbs.get('no_spb')?.setValue(
      this.myProdService.currDate.strMonthYear + '-' +
      this.myProdService.defCompany.divisi + '-' +
      this.myProdService.frmDeliveryTbs.get('spb_kbn')?.value
    );
    //console.log('monthYearStr', this.myProdService.frmDeliveryTbs.get('monthYearStr')?.value);
    //console.log('currDate', this.myProdService.currDate.strMonthYear);
    this.myProdService.frmDeliveryTbs.get('monthYearStr')?.setValue(this.myProdService.currDate.strMonthYear);
  }


  private GetListHaStatement() {
    this.myProdService.GetListHaStatement().subscribe({
      next: (value: any) => {
        // console.log('listHaStatement', value[0]);
        setTimeout(() => {
          this.listHaStatement = value[0];
        });
      },
      error: (error) => {
        console.log('error', error);
      },
      complete: () => {
        // console.log('complete');
        this.myProdService.GetListDataPks().subscribe({
          next: (value: any) => {
            // console.log('listDataPks', value);
            this.listDataPks = value;
          },
          error: (error) => {
            console.log('error', error);
          }
        })

      }
    })
  }

  private UpdateTotalPanenKbn() {
    this.totalPanenKbn.UpdateTotal(this.panenKebunControls.map(item => item.value as PanenKebunClass));
  }

  public InputValueChange(event: any,
                          options: 'estate' | 'divisi' | 'total_brt' | 'netto' | 'tgl_panen' |
                            'id_blok', _index?: number | undefined) {
    switch (options) {
      case 'estate':
        // console.log('estate change');
        break;
      case 'divisi':
        // console.log('divisi change', event);
        this.myProdService.defCompany.setSelected(
          this.myAppService.company,
          this.myProdService.frmDeliveryTbs.get('comp_est')?.value,
          event
        );
        // console.log('defCompany', this.myProdService.defCompany);
        this.GetListHaStatement();
        // this.RefreshDailyDeliveryTbs();
        this.ResetFrmDelivery();
        break;
      case 'total_brt':
        const panenKebunArray = this.myProdService.frmDeliveryTbs.get('panen_kebun') as FormArray;
        if (_index !== undefined) {
          panenKebunArray.controls[_index].get('jml_brt')?.setValue(
            (panenKebunArray.at(_index).get('jml_jjg')?.value * panenKebunArray.at(_index).get('kmdl')?.value) + panenKebunArray.at(_index).get('brdln')?.value
          );
          let brt_total_kbn = 0;
          panenKebunArray.controls.forEach(element => {
            brt_total_kbn += element.get('jml_brt')?.value;
          })
          this.myProdService.frmDeliveryTbs.get('brt_tot_kbn')?.setValue(brt_total_kbn);
          this.UpdateTotalPanenKbn();
        }
        break;
      case 'id_blok':
        // console.log('id_blok change', event);
        break;
      case 'netto':
        this.netto1 = this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'brt_bto'])?.value -
          this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'brt_tra'])?.value;
        this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'brt_nto'])?.setValue(
          this.netto1 - this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'sort_kg'])?.value);
        this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'sort_pr'])?.setValue((this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'sort_kg'])?.value / this.netto1) * 100);
        this.myProdService.frmDeliveryTbs.get('brt_nto')?.setValue(this.netto1 - this.myProdService.frmDeliveryTbs.get(['penerimaan_pks', 'sort_kg'])?.value);
        break;
      case 'tgl_panen':
        this.myProdService.currDate = new CurrDateClass(event);
        // console.log('tgl_panen change', event, this.myProdService.currDate.strMonthYear);
        this.myProdService.frmDeliveryTbs.get('no_spb')?.setValue(
          this.myProdService.currDate.strMonthYear + '-' +
          this.myProdService.defCompany.divisi + '-' +
          this.myProdService.frmDeliveryTbs.get('spb_kbn')?.value
        );
        this.myProdService.frmDeliveryTbs.get('monthYearStr')?.setValue(this.myProdService.currDate.strMonthYear);
        let __id = this.myProdService.defCompany.id + this.myProdService.currDate.strMonthYear;
        this.myProdService.frmDeliveryTbs.get('id')?.setValue(__id);
        break;
    }
  }

  MyButtonAction(action: 'save' | 'update' | 'clear' | 'delete' | 'test-save') {
    switch (action) {
      case 'save':
        //console.log('save');
        //console.log('frmDelivery', this.myProdService.frmDeliveryTbs.value);
        this.myAppService.isLoading = true;
        //console.log('frmDelivery', this.myProdService.frmDeliveryTbs.value);
        this.http.put('/myApp/insert-one', {
          collectionName: this.myAppService.databases.delivery_tbs,
          document: this.myProdService.frmDeliveryTbs.value
        }).subscribe({
          next: (value: any) => {
            this.myAppService.toastMsg.SetValue('success', ['Data TBS berhasil disimpan', 'Have a nice day'], 2000, true);
          }, error: error => {
            console.log('error save tbs delivery', error);
          }, complete: () => {
            setTimeout(() => {
              this.myAppService.isLoading = false;
              this.myButton.SetUpdate();
            }, 500);
          }
        })
        break;
      case 'update':
        this.myAppService.isLoading = true;
        this.http.put('/myApp/update-one', {
          collectionName: this.myAppService.databases.delivery_tbs,
          filter: {_id: this.myProdService.frmDeliveryTbs.get('_id')?.value},
          document: this.myProdService.frmDeliveryTbs.value
        }).subscribe({
          next: (value: any) => {
            this.myAppService.toastMsg.SetValue('success', ['Data TBS berhasil diupdate', 'Have a nice day'], 2000, true);
          }, error: error => {
          }, complete: () => {
            setTimeout(() => {
              this.myAppService.isLoading = false;
            }, 500)
          }
        })
        break;
      case 'clear':
        this.myProdService.defCompany = new CompanySelectedClass();
        this.myProdService.selectedKeysKbn = {};
        this.myButton = new MyButtonClass();
        this.ResetFrmDelivery();
        break;
      case 'delete':
        this.showDialogModal = new DialogTypeClass('delete', ['Are You Sure .....', 'Delete record, data will be lost forever'], true);
        break;
      case 'test-save':
        //console.log('save');
        //console.log('frmDelivery', this.myProdService.frmDeliveryTbs.value);
        break;

    }
  }


  public SearchNoSpb() {
    let no_spb = '';
    no_spb = this.myProdService.currDate.strMonthYear + '-' +
      this.myProdService.defCompany.divisi + '-' +
      this.myProdService.frmDeliveryTbs.get('spb_kbn')?.value;
    this.myProdService.frmDeliveryTbs.get('no_spb')?.setValue(no_spb);
    let param = {
      collectionName: 'lsk-delivery-tbs',
      query: {no_spb: no_spb}
    }
    this.myAppService.isLoading = true;
    this.http.post('/myApp/find-by-query', param, {}).subscribe({
      next: (value: any) => {
        if (value) {
          this.ResetFrmDelivery(value);
          this.myButton.SetUpdate();
          this.myAppService.toastMsg.SetValue('warning', ['Data di ketemukan', 'silahkan Update'], 2000, true)
          this.InputValueChange('', 'netto');
          this.UpdateTotalPanenKbn();
        }
      },
      error: (error) => {
        // console.log('error', error);
      },
      complete: () => {
        this.myAppService.isLoading = false;
        // console.log('complete');
      }
    })
  }

  IdBlokChange(event: any, _rowIndex: any) {
    let _index_blok = this.listHaStatement.ha_stmnt.findIndex(x => x.id_blok === event);
    if (_index_blok !== -1) {
      this.panenKebunControls.at(_rowIndex)?.get('blok')?.setValue(this.listHaStatement.ha_stmnt[_index_blok].blok);
    }
  }

  AddPanenKbn() {
    const panenKebunArray = this.myProdService.frmDeliveryTbs.get('panen_kebun') as FormArray;
    panenKebunArray.push(this.createPanenKebunForm());
  }

  ResetFrmDelivery(data?: TbsDeliveryClass) {
    if (data) {
      // data is "truthy" (has value)
      this.myProdService.frmDeliveryTbs = this.myProdService.CreateTbsDeliveryForm(data);
    } else {
      // data is "falsy" (null, undefined, etc.)
      this.myProdService.frmDeliveryTbs = this.myProdService.CreateTbsDeliveryForm();
    }
    // console.log('ResetFrmDelivery', this.frmDelivery.value);

  }

  private createPanenKebunForm(data?: PanenKebunClass): FormGroup {
    return this.fb.group({
      id_blok: [data?.id_blok ?? ''],
      blok: [data?.blok ?? ''],
      jml_jjg: [data?.jml_jjg ?? 0, Validators.required],
      kmdl: [data?.kmdl ?? 0],
      brdln: [data?.brdln ?? 0],
      jml_brt: [data?.jml_brt ?? 0],
    });
  }

  get panenKebunControls() {
    return (this.myProdService.frmDeliveryTbs.get('panen_kebun') as FormArray).controls;
  }

  RemovePanenKbn(index: number) {
    const panenKebunArray = this.myProdService.frmDeliveryTbs.get('panen_kebun') as FormArray;
    panenKebunArray.removeAt(index);
  }

  public idBlokfilterSettings: DropDownFilterSettings = {
    caseSensitive: false,
    operator: "contains",
  };


  CloseModalDialog(event: any) {
    this.showDialogModal.type = false;
    this.myAppService.isLoading = true;
    switch (event) {
      case 'submit':
        //console.log('Delete Data =======')
        let param = this.myAppService.databases.delivery_tbs + '/' + this.myProdService.frmDeliveryTbs.get('_id')?.value
        this.http.delete('/myApp/delete-one/' + param).subscribe({
          next: (value: any) => {
            //console.log('response after delete', value);
          }, error: error => {
            console.log('error delete tbs delivery', error);
            this.myAppService.toastMsg.SetValue('error', ['Data TBS gagal di hapus', 'mohon cek kembali'], 2000, true);
          }, complete: () => {
            setTimeout(() => {
              this.myAppService.isLoading = false;
              this.ResetFrmDelivery();
              this.myButton = new MyButtonClass();
              this.myAppService.toastMsg.SetValue('success', ['Data TBS berhasil didelete', 'secara permanen'], 2000, true);
            }, 500)
          }
        })

        break;
      case 'cancel':

        break;
    }

  }

  protected readonly searchIcon = searchIcon;
  protected readonly minusIcon = minusIcon;
  protected readonly trashIcon = trashIcon;
  protected readonly plusIcon = plusIcon;

  protected readonly xIcon = xIcon;
  protected readonly checkIcon = checkIcon;
}
