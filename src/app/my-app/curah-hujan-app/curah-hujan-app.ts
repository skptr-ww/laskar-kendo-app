import {Component, OnInit} from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {CurahHujanService, ItemsCurahHujan} from './curah-hujan.service';
import {FULL_MONTH_STR} from '../../../assets/options';
import {CurrDateClass, MyButtonClass} from '../../my-app.class';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ActionsLayout} from '@progress/kendo-angular-dialog';

@Component({
  selector: 'app-curah-hujan-app',
  standalone: false,
  templateUrl: './curah-hujan-app.html',
  styleUrl: './curah-hujan-app.css',
})

export class CurahHujanApp implements OnInit {
  private param: any;
  isLoadingGrid: LoadingGridClass = new LoadingGridClass(false);
  selectedYearKeys: number[] = [];
  selectedMonthKeys: number[] = [];
  selectedDailyKeys: number[] = [];
  listDailyHujan: ItemsCurahHujan[] = []
  listDailyCurahHujan: DailyCurahHujanClass[] = [];
  dailyCurahHujanForm: FormGroup;
  showAddDailyCurahHujan: boolean = false;
  public actionsLayout: ActionsLayout = "end";
  myButton: MyButtonClass = new MyButtonClass();
  headerUpdate: string = 'Input Curah Hujan';
  showYearlyChart: boolean = false;
  showMonthlyChart: boolean = false;
  modalSection: boolean = false;


  protected readonly FULL_MONTH_STR = FULL_MONTH_STR;
  constructor(
    public myAppService: MyAppService,
    public myCurahService: CurahHujanService,
    private fb: FormBuilder,
  ) {
    console.log('myAppService', this.myAppService);
    this.dailyCurahHujanForm = this.createDailyCurahHujanForm();

  }




  ngOnInit(): void {
    this.RefreshCurahHujan();
    this.showAddDailyCurahHujan = false;

  }

  get id(): string {
    this.param = []
    let _idCompany = this.myAppService.defCompany.id;
    let _currMonthYear = this.myCurahService.currDate.yearMonthStr
    return _idCompany+_currMonthYear;
  }

  createDailyCurahHujanForm(data?: DailyCurahHujanClass): FormGroup {
    let _date = data?.date ? new Date(data.date) : new Date();
    _date = new Date(_date.getFullYear(), _date.getMonth(), _date.getDate());
    return this.fb.group({
      _id: [data?._id ?? null],
      id: [data?.id ?? null, Validators.required],
      tahun: [data?.tahun ?? new Date().getFullYear(), Validators.required],
      bulan: [data?.bulan ?? new Date().getMonth() + 1, Validators.required],
      date: [_date ?? new Date(), Validators.required],
      comp_id: [data?.comp_id ?? this.myAppService.defCompany.comp_id, Validators.required],
      comp_est: [data?.comp_est ?? this.myAppService.defCompany.comp_est, Validators.required],
      divisi: [data?.divisi ?? this.myAppService.defCompany.divisi, Validators.required],
      jumlah: [data?.jumlah ?? 0, Validators.required],
      last_updt: [data?.last_updt ?? new Date()],
      // tgl: [data?.date ? new Date(data.date).toLocaleDateString('id-ID') : new Date().toLocaleDateString('id-ID')],
      tgl: [data?.tgl ?? new Date().getDate()],
      note: [data?.note ?? ''],
    });
  }

  private RefreshCurahHujan() {
    //Get Year Curah Hujan
    this.param = {
      collectionName: 'lsk-curah-hujan-01',
      year: this.myCurahService.currDate.year,
      month: this.myCurahService.currDate.month,
      filter: [
        {comp_id: this.myAppService.defCompany.comp_id},
        {comp_est: this.myAppService.defCompany.comp_est},
        {divisi: this.myAppService.defCompany.divisi}
      ]
    }
    this.myCurahService.GetYearCurahHujan(this.param).subscribe({
      next: (yearly: any) => {
        this.isLoadingGrid.grid1 = true;
        this.isLoadingGrid.grid2 = true;
        if(yearly.length > 0){
          this.myCurahService.listYearCurahHujan = yearly.slice();
          this.selectedYearKeys = [0];
          this.selectedYearKeys = [0];
          this.selectedDailyKeys = [];
          if(this.myCurahService.listYearCurahHujan[0].year !== new Date().getFullYear()) {
            let indexCurrentYear = this.myCurahService.listYearCurahHujan.findIndex((item: YearCurahHujanClass) => item.year == this.myCurahService.currDate.year);
            if(indexCurrentYear !== -1) {
              this.selectedYearKeys = [indexCurrentYear];
            }
          }
          //console.log('list year curah hujan', this.myCurahService.listYearCurahHujan);
          this.param.year = this.myCurahService.listYearCurahHujan[0].year;
        } else {
          this.myCurahService.listYearCurahHujan = [];
          this.selectedYearKeys = [];
        }
      },
      error: (err: any) => {
        //console.log('error get year curah hujan', err);

      },
      complete: () => {
        this.RefreshMonthlyCurahHujan();
        //console.log('complete get year curah hujan');

      }
    });
  }

  private RefreshMonthlyCurahHujan() {
    this.isLoadingGrid.grid2 = true;
    this.myCurahService.GetMonthlyCurahHujan(this.param).subscribe({
      next: (monthly: any) => {
        try{
          if(monthly.length > 0) {
            this.myCurahService.listMonthlyCurahHujan = monthly.slice();
            //console.log('list monthly curah hujan', this.myCurahService.listMonthlyCurahHujan);
            this.isLoadingGrid.grid2 = false;
            if(this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]].year == new Date().getFullYear()) {
              this.myCurahService.currDate = new CurrDateClass(new Date());
              //console.log("===========================",this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]].year, new Date().getFullYear() , this.myCurahService.currDate.year )
              //console.log("+++++++++++++++++++++++++++", new Date().getMonth())
              this.selectedMonthKeys = [new Date().getMonth()];
            } else {
              this.selectedMonthKeys = [0];
            }
            this.SetCurrDate(
              this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]].year,
              this.myCurahService.listMonthlyCurahHujan[this.selectedMonthKeys[0]].month
            );
            this.RefreshDailyCurahHujan();
          } else {
            this.myCurahService.listMonthlyCurahHujan = [];
            this.listDailyCurahHujan = []
            this.selectedMonthKeys = [];
          }
        }catch(e) {
            //console.log('error set monthly curah hujan ?????????????????', e);
            this.selectedMonthKeys = [0];
            let Year = this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]].year;
            let Month = this.myCurahService.listMonthlyCurahHujan[0]?.month ?? 1;
            //console.log('Year Month', Year, Month);
            this.SetCurrDate(Year, Month);
            this.RefreshDailyCurahHujan();

        }

      },
      error: (err: any) => {
        //console.log('error get monthly curah hujan', err);
      },
      complete: () => {
        //console.log('complete get monthly curah hujan');
        if(this.myCurahService.listMonthlyCurahHujan.length > 0) {
          let paramDaily = this.myAppService.defCompany.id + this.myCurahService.currDate.yearMonthStr;
          //console.log('param daily', paramDaily);
        }
        setTimeout(() => {
          this.myAppService.isLoading = false;
          this.isLoadingGrid.grid2 = false;
        }, 500)
      }
    })
  }

  private SetCurrDate(_year: number, _month: number) {
    const year = _year;
    const month = _month; // February
    const day = 1;
    const dateObject = new Date(year, month - 1, day);
    this.myCurahService.currDate = new CurrDateClass(dateObject);
    //console.log('new curr date', newCurrDate);

  }

  private RefreshDailyCurahHujan() {
    this.isLoadingGrid.grid3 = true;
    let _id = this.myAppService.defCompany.id + this.myCurahService.currDate.yearMonthStr;
    let param = {
      collectionName: 'lsk-curah-hujan-01',
      filter: {id: _id}
    }
    this.myCurahService.GetDailyCurahHujan({collectionName: 'lsk-curah-hujan-01', filter: {id: _id}}).subscribe({
      next: (daily: any) => {
        if(daily.length > 0) {
          this.listDailyCurahHujan = daily.slice();

          //console.log('list daily curah hujan', this.listDailyCurahHujan);
        } else {
          this.listDailyCurahHujan = [];
          this.RefreshCurahHujan();
        }
      },
      error: (err: any) => {
        //console.log('error get daily curah hujan', err);
      },
      complete: () => {
        setTimeout(() => {
          this.isLoadingGrid.grid3 = false;
        }, 500)
      }
    })

  }

  public InputValueChange(event: any, options: 'estate' | 'divisi' | 'bulan' | 'tahun') {
    //console.log('event input value change', event);
    switch (options) {
      case 'divisi':
        this.myAppService.defCompany.setSelected(
          this.myAppService.company,
          this.myAppService.defCompany.comp_est,
          this.myAppService.defCompany.divisi);
        this.param = {
          collectionName: 'lsk-curah-hujan-01',
          filter: [
            {comp_id: this.myAppService.defCompany.comp_id},
            {comp_est: this.myAppService.defCompany.comp_est},
            {divisi: this.myAppService.defCompany.divisi}
          ]
        }
        this.RefreshCurahHujan();
        break;
      case 'tahun':
        //console.log('tahun', event);
        break;
    }
  }

  public GridSelectedChange(event: any, options: string) {
    switch (options) {
      case 'tahun':
        //console.log('tahun', event, this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]]);
        this.param.year = this.myCurahService.listYearCurahHujan[this.selectedYearKeys[0]].year;
        this.selectedMonthKeys = [0];
        this.selectedDailyKeys = [];
        this.RefreshMonthlyCurahHujan();

        break;
        case 'monthly':
          let _year = this.myCurahService.listMonthlyCurahHujan[this.selectedMonthKeys[0]].year;
          let _month = this.myCurahService.listMonthlyCurahHujan[this.selectedMonthKeys[0]].month;
          //console.log('monthly', event, this.myCurahService.listMonthlyCurahHujan[this.selectedMonthKeys[0]], _month);
          this.SetCurrDate(_year, _month);
          this.selectedDailyKeys = [];
          this.RefreshDailyCurahHujan()
          break;
      case 'daily':
        let selectedDaily = event.selectedRows[0]?.dataItem;
        this.dailyCurahHujanForm = this.createDailyCurahHujanForm(selectedDaily);
        //console.log('daily', event, selectedDaily, this.dailyCurahHujanForm.value);
        break;
    }
  }

  public OnAddCurahHujan() {
    this.myButton.save.text = 'Save';
    this.dailyCurahHujanForm = this.createDailyCurahHujanForm();
    this.myCurahService.currDate = new CurrDateClass(this.dailyCurahHujanForm.get('date')?.value ?? new Date());
    this.dailyCurahHujanForm.get('id')?.setValue(this.myAppService.defCompany.id + this.myCurahService.currDate.yearMonthStr);
    this.RefreshCurahHujan();
    this.showAddDailyCurahHujan = true;
  }

  public OnEditCurahHujan() {
    this.myButton.save.text = 'Update';
    this.showAddDailyCurahHujan = true;
  }

  public OnRemoveCurahHujan() {
    //console.log('remove curah hujan', this.dailyCurahHujanForm.value);
    let param = {
      collectionName: 'lsk-curah-hujan-01',
      _id: this.dailyCurahHujanForm.get('_id')?.value
    }
    this.myCurahService.DeleteCurahHujan(param).subscribe({
      next: (res: any) => {
        console.log('res delete daily curah hujan', res);
        this.myAppService.toastMsg.SetValue('error', ['Delete record done', 'data has been deleted'], 2000, true);
      },
      error: (err: any) => {
        //console.log('error delete daily curah hujan', err);
      },
      complete: () => {
        console.log('complete delete daily curah hujan');
        this.RefreshDailyCurahHujan();
      }
    })
  }

  public OnDialogClose() {
    this.showAddDailyCurahHujan = false;
  }

  public OnDialogSubmit() {
    switch (this.myButton.save.text) {
      case 'Save':
        this.dailyCurahHujanForm.get('tgl')?.setValue(new Date(this.dailyCurahHujanForm.get('date')?.value).getDate());
        //console.log('daily curah hujan form', this.dailyCurahHujanForm.value);
        this.myCurahService.InsertCurahHujan({
          collectionName: 'lsk-curah-hujan-01',
          document: this.dailyCurahHujanForm.value
        }).subscribe({
          next: (res: any) => {
            //console.log('res insert daily curah hujan', res);
            this.myAppService.toastMsg.SetValue('success', ['Save data record done', 'data has been saved'], 2000, true)
            this.RefreshCurahHujan();
          },
          error: (err: any) => {
            //console.log('error insert daily curah hujan', err);
          },
          complete: () => {
            this.OnDialogClose();
          }
        })
        break;
        case 'Update':
          //console.log('daily curah hujan form', this.dailyCurahHujanForm.value);
          let param = {
            collectionName: 'lsk-curah-hujan-01',
            document: this.dailyCurahHujanForm.value,
            filter: {_id: this.dailyCurahHujanForm.get('_id')?.value}
          }
          this.myCurahService.UpdateCurahHujan(param).subscribe({
            next: (res: any) => {
              //console.log('res update daily curah hujan', res);
              this.myAppService.toastMsg.SetValue('warning', ['Update data record done', 'data has been updated'], 2000, true)
              this.RefreshCurahHujan();
            },
            error: (err: any) => {
              //console.log('error update daily curah hujan', err);
            },
            complete: () => {
              this.OnDialogClose();
            }
          })
          break;
    }

  }

  OnChangeDate(event: Date) {
    let _year = new Date(event).getFullYear();
    let _month = new Date(event).getMonth();
    //console.log('event change date', event);
    //console.log('currDate', this.myCurahService.currDate);
    this.myCurahService.currDate = new CurrDateClass(event);
    this.dailyCurahHujanForm.get('id')?.setValue(this.myAppService.defCompany.id + this.myCurahService.currDate.yearMonthStr);
    this.dailyCurahHujanForm.get('tahun')?.setValue(event.getFullYear());
    this.dailyCurahHujanForm.get('bulan')?.setValue(event.getMonth() + 1);
    this.dailyCurahHujanForm.get('tgl')?.setValue(event.getDate());
    this.RefreshCurahHujan();
  }

  toggleWindow(event: any, _action: boolean) {
    //console.log('Close Window: ');
    // event === 'close' ? this.close.emit() : null;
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

class LoadingGridClass {
  grid1: boolean = false;
  grid2: boolean = false;
  grid3: boolean = false;
  constructor(_isLoading: boolean) {
    this.grid1 = this.grid2 = this.grid3 = _isLoading;
  }
}

class DailyCurahHujanClass {
  _id: string;
  id: string;
  tahun: number;
  bulan: number;
  date: Date;
  comp_id: string;
  comp_est: string;
  divisi: string;
  jumlah: string;
  last_updt: Date;
  tgl: number;
  note: string;
  constructor() {
    this._id = "";
    this.id = "";
    this.tahun = 0;
    this.bulan = 0;
    this.date = new Date();
    this.comp_id = "";
    this.comp_est = "";
    this.divisi = "";
    this.jumlah = "";
    this.last_updt = new Date();
    this.tgl = 1;
    this.note = "";
  }
}
