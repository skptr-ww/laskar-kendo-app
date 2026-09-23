import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MyAppService } from '../../../my-app.service';
import {CompanySelectedClass, CurrDateClass, MyButtonClass} from '../../../my-app.class';
import {
  arrowRotateCwIcon, checkIcon,
  chevronLeftIcon, chevronRightIcon,
  cleanOutlineIcon,
  fileAddIcon,
  listLatinSmallIcon,
  minusIcon,
  pencilIcon,
  plusIcon,
  saveIcon, trashIcon, xIcon
} from '@progress/kendo-svg-icons';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {RealItemsClass} from './target-tbs.class';

interface MonthItem { text: string; value: number; }

@Component({
  selector: 'app-target-tbs-app',
  standalone: false,
  templateUrl: './target-tbs-app.html',
  styleUrls: ['./target-tbs-app.css'],
})
export class TargetTbsApp implements OnInit {
  public frmTargetTbs: FormGroup = new FormGroup({});
  public currDate: CurrDateClass = new CurrDateClass(new Date());
  public icon = {
    plus: plusIcon, minus: minusIcon, fileAdd: fileAddIcon,
    pencil: pencilIcon, save: saveIcon, clean: cleanOutlineIcon,
    list: listLatinSmallIcon, trash: trashIcon, x: xIcon, check: checkIcon,
    prev: chevronLeftIcon, next: chevronRightIcon, refresh: arrowRotateCwIcon
  };
  public defCompany: CompanySelectedClass;
  public myButton: MyButtonClass = new MyButtonClass();
  public months: MonthItem[] = [
    { text: 'Januari', value: 1 },
    { text: 'Februari', value: 2 },
    { text: 'Maret', value: 3 },
    { text: 'April', value: 4 },
    { text: 'Mei', value: 5 },
    { text: 'Juni', value: 6 },
    { text: 'Juli', value: 7 },
    { text: 'Agustus', value: 8 },
    { text: 'September', value: 9 },
    { text: 'Oktober', value: 10 },
    { text: 'November', value: 11 },
    { text: 'Desember', value: 12 },
  ];

  constructor(
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    myAppService.company.estate[0].divisi.push({
      label: 'TBS Pihak Ke Tiga',
      value: 'phk-tiga',
      astn: [''],
      mdr_pn: [''],
      krni_pn: [''],
      mdr_trp: ['']
    })
    this.defCompany = new CompanySelectedClass();
    this.defCompany.setSelected(myAppService.company, 'GME', 'gms')
    this.frmTargetTbs = this.resetFrmTargetTbs();
    console.log('currDate', this.currDate);
    console.log('myAppService: ', this.myAppService);
    console.log('myAppService.company: ', this.myAppService.company);
    console.log('defCompany: ', this.defCompany);

  }

  ngOnInit() {

    this.frmTargetTbs = this.resetFrmTargetTbs();
    this.myAppService.isLoading = false;
    let id = this.frmTargetTbs.get('id')?.value;
    this.getRealisasiTbsByMonthYear().subscribe({
      next: value => {
        console.log('value', value);
        if (value.length !==0 ) {
          this.frmTargetTbs.patchValue({
            real: {
              total_brt_nto1: value[0].total_brt_nto1,
              total_sort_kg: value[0].total_sort_kg,
              avg_sort_pr: value[0].avg_sort_pr,
              total_brt_nto2: value[0].total_brt_nto2,
            }
          })
          console.log('frmTargetTbs', this.frmTargetTbs.value);
        }
      }
    })
  }

  private getRealisasiTbsByMonthYear(): Observable<any> {
    let param = {
      collectionName: 'lsk-delivery-tbs',
      id: this.frmTargetTbs.get('id')?.value,
      user: this.myAppService.myUsers.nick_name
    }
    console.log('param', param);
    return this.http.post('/myDashboard/get-realisasi-tbs-by-month-year', param, {})
  }

  private getRealisasiTbsPhkTigaByMonthYear(): Observable<any> {
    let param = {
      collectionName: 'lsk-prod-phk-3',
      year: this.currDate.year,
      month: this.currDate.month,
      user: this.myAppService.myUsers.nick_name
    }
    return this.http.post('/myDashboard/get-realisasi-tbs-phk-tiga-by-month-year', param, {})
  }

  InputValueChange(event: any, options: 'divisi' | 'monthly') {

    switch (options) {
      case 'monthly':
        this.currDate = new CurrDateClass(event);
        this.frmTargetTbs.get('id')?.setValue(this.defCompany.SetId(this.myAppService.company) + this.currDate.strMonthYear);
        this.frmTargetTbs.get('year')?.setValue(this.currDate.date.getFullYear());
        this.frmTargetTbs.get('month')?.setValue(this.currDate.date.getMonth() + 1);
        this.frmTargetTbs.get('month_year_str')?.setValue(this.currDate.monthYearStr);
        break;
        case 'divisi':
          this.frmTargetTbs.get('divisi')?.setValue(event, { emitEvent: true });
          this.frmTargetTbs.patchValue({
            real: {
              total_brt_nto1: 0,
              total_sort_kg: 0,
              avg_sort_pr: 0,
              total_brt_nto2: 0,
            }
          })
          if(event === 'gms' || event === 'gmd' || event === 'gmt') {
            this.defCompany.setSelected(this.myAppService.company, 'GME', event);
            this.defCompany.SetId(this.myAppService.company);
            this.frmTargetTbs.get('id')?.setValue(this.defCompany.SetId(this.myAppService.company) + this.currDate.strMonthYear);
            this.getRealisasiTbsByMonthYear().subscribe({
              next: value => {
                console.log('value', value);
                if (value.length !==0 ) {
                  this.frmTargetTbs.patchValue({
                    real: {
                      total_brt_nto1: value[0].total_brt_nto1,
                      total_sort_kg: value[0].total_sort_kg,
                      avg_sort_pr: value[0].avg_sort_pr,
                      total_brt_nto2: value[0].total_brt_nto2,
                    }
                  })
                  console.log('frmTargetTbs', this.frmTargetTbs.value);
                }
              }
            })
          } else {
            /**
             * Pihak ke tiga
             */
            this.frmTargetTbs.get('id')?.setValue('phk-tiga' + this.currDate.strMonthYear);
            console.log('frmTargetTbs', this.frmTargetTbs.value);
            this.getRealisasiTbsPhkTigaByMonthYear().subscribe({
              next: value => {
                console.log('value', value);
                if (value.length !==0 ) {
                  this.frmTargetTbs.patchValue({
                    real: {
                      total_brt_nto1: value[0].total_brt_nto1,
                      total_sort_kg: value[0].total_sort_kg,
                      avg_sort_pr: value[0].avg_sort_pr,
                      total_brt_nto2: value[0].total_brt_nto2,
                    }
                  })
                }
              }
            })
          }

          console.log('defCompany', this.defCompany);
          console.log('frmTargetTbs', this.frmTargetTbs.value);
          break;

    }
    console.log('event', event);
    console.log('frm', this.frmTargetTbs.value);
  }

  onSubmit() {
    if (this.frmTargetTbs.invalid) {
      this.frmTargetTbs.markAllAsTouched();
      return;
    }
    // Placeholder submit action
    console.log('Submit frmTargetTbs', this.frmTargetTbs.value);
  }

  onReset() {
    this.frmTargetTbs.reset(this.resetFrmTargetTbs().value);
  }

  onClear() {

  }

  onSave() {
    if(this.myButton.save.text === 'Save') {
      /**
       * Save data lengkapi data dahulu
       */
      console.log('frmTargetTbs', this.frmTargetTbs.value);
    } else {
      /**
       * Update Data
       */
    }
  }

  onDelete() {

  }

  private resetFrmTargetTbs(data?: any): FormGroup {
    let idCompanyMonthYear = '';
    if(!data) {
      idCompanyMonthYear = this.defCompany.SetId(this.myAppService.company)+this.currDate.strMonthYear;
      console.log('idCompanyMonthYear', idCompanyMonthYear);
    }
    const d = data || {};
    return this.fb.group({
      _id: [d._id || ''],
      id: [d.id || idCompanyMonthYear, Validators.required],
      selectedDate: [d.selectedDate || this.currDate.date, Validators.required],
      divisi: [d.divisi || this.defCompany.divisi, Validators.required],
      year: [d.year ?? this.currDate.date.getFullYear(), Validators.required],
      month: [d.month ?? this.currDate.date.getMonth() + 1, Validators.required],
      month_year_str: [d.month_year_str || this.currDate.monthYearStr, Validators.required],
      trgt: [d.trgt ?? 0, [Validators.required, Validators.min(1)]],
      real: this.createReal(d?.real ?? new RealItemsClass()),
    });
  }

  private createReal(d?: any): FormGroup {
    return this.fb.group({
      total_brt_nto1: [d.real?.total_brt_nto1 ?? 0, [Validators.min(0)]],
      total_sort_kg: [d.real?.total_sort_kg ?? 0, [Validators.min(0)]],
      avg_sort_pr: [d.real?.avg_sort_pr ?? 0, [Validators.min(0), Validators.max(100)]],
      total_brt_nto2: [d.real?.total_brt_nto2 ?? 0, [Validators.min(0)]],
    })
  }


}
