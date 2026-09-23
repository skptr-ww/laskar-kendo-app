import {Component, OnInit} from '@angular/core';
import {NewCurahHujanService} from './new-curah-hujan.service';
import {
  curahHujanItemsClass,
  LoadingGridClass,
  NewCurahHujanClass,
  NewSummaryCurahHujanClass
} from './new-curah-hujan.class';
import {MyAppService} from '../../my-app.service';
import {CurrDateClass, MyButtonClass} from '../../my-app.class';
import {ActionsLayout} from '@progress/kendo-angular-dialog';

@Component({
  selector: 'app-new-curah-hujan.component',
  standalone: false,
  templateUrl: './new-curah-hujan.component.html',
  styleUrl: './new-curah-hujan.component.css',
})
export class NewCurahHujanComponent implements OnInit {
  isLoadingGrid: LoadingGridClass = new LoadingGridClass(false);
  // listSummaryNewCurahHujan: NewSummaryCurahHujanClass[] = [];
  headerUpdate: string = 'New Curah Hujan';
  newCurahHujan: NewCurahHujanClass;
  selectedYearKeys: number[] = [0];
  selectedMonthKeys: number[] = [];
  selectedDailyKeys: number[] = [];
  showAddRow: boolean = false;
  dailyDataUpdate: curahHujanItemsClass;
  myButton: MyButtonClass;
  showAddData: boolean = false;
  showMonthlyChart: boolean = false;
  showYearlyChart: boolean = false;
  cekStatus: cekStatus = new cekStatus();
  public minDate: Date ;
  public maxDate: Date ;
  public actionsLayout: ActionsLayout = "end";

  constructor(
    public myAppService: MyAppService,
    public myNewCurahHujanService: NewCurahHujanService
  ) {
    this.newCurahHujan = new NewCurahHujanClass(this.myAppService.defCompany, this.myNewCurahHujanService.currDate);
    this.myButton = new MyButtonClass();
    this.myButton.SetAdd();
    this.dailyDataUpdate = new curahHujanItemsClass();
    this.minDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month - 1, 1);
    this.maxDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month, 0);
    this.myNewCurahHujanService.listSummaryNewCurahHujan = new Array(new NewSummaryCurahHujanClass());
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.myAppService.isLoading = false
    }, 500)
    this.RefreshSummaryCurahHujan()
  }

  RefreshSummaryCurahHujan() {
    this.cekStatus = new cekStatus();
    let param = {
      collectionName: this.myAppService.databases.curah_hujan,
      id: this.myAppService.defCompany.id,
    }
    this.myNewCurahHujanService.GetSummaryNewCurahHujan(param).subscribe({
      next: (value: any[]) => {
        console.log("=================value SummaryCurahHujan", value);
        if(value.length == 0) {
          // ini mneyatakan tahun tidak ada
          console.log("=================ini mneyatakan tahun tidak ada ============");
          this.myNewCurahHujanService.listSummaryNewCurahHujan = value.slice();
        } else {
          this.myNewCurahHujanService.listSummaryNewCurahHujan = value.slice();
          let _indexYearToday = this.myNewCurahHujanService.listSummaryNewCurahHujan.findIndex(item => item._id === new Date().getFullYear());
          this.cekStatus.indexYear = _indexYearToday;
          console.log("=================indexYearToday", _indexYearToday);
          let _indexMonthToday = this.myNewCurahHujanService.listSummaryNewCurahHujan[_indexYearToday].monthly.length;
          console.log("=================indexMonthToday", _indexMonthToday);
          if(_indexMonthToday > 0) {
            this.cekStatus.isMonthlyData = true;
          }
        }
      }
    })

    this._RefreshSummaryCurahHujan();
  }

  _RefreshSummaryCurahHujan() {
    let param = {
      collectionName: this.myAppService.databases.curah_hujan,
      id: this.myAppService.defCompany.id,
    }
    console.log("=================param", param);
    this.myNewCurahHujanService.GetSummaryNewCurahHujan(param).subscribe({
      next: (value: any[]) => {
        if(value.length == 0) {
          this.myNewCurahHujanService.listSummaryNewCurahHujan = new Array(new NewSummaryCurahHujanClass(new NewSummaryCurahHujanClass()));
          this.newCurahHujan = new NewCurahHujanClass(this.myAppService.defCompany, this.myNewCurahHujanService.currDate);
          this.selectedMonthKeys = [];
          this.selectedDailyKeys = [];
          this.cekStatus = new cekStatus();
        } else {
          this.myNewCurahHujanService.listSummaryNewCurahHujan = value.slice();
          let _indexYearToday = this.myNewCurahHujanService.listSummaryNewCurahHujan.findIndex(item => item._id === new Date().getFullYear());
          if(_indexYearToday === -1) {
            let _data = new Array(new NewSummaryCurahHujanClass(new NewSummaryCurahHujanClass()));
            _data[0]._id = new Date().getFullYear();
            this.myNewCurahHujanService.listSummaryNewCurahHujan.splice(0, 0, ..._data);
          } else {
            let param = {
              collectionName: this.myAppService.databases.curah_hujan,
              query: {_id: this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly[0]._id}
            }
            this.isLoadingGrid.grid3 = true;
            this.myNewCurahHujanService.FindCurahHujanBy_id(param).subscribe({
              next: (value: any) => {
                this.newCurahHujan = value;
                this.selectedMonthKeys = [0];
                this.selectedDailyKeys = [0];
              },
              error: error => {
                console.log(error);
              },
              complete: () => {
                this.isLoadingGrid.grid3 = false;
              }
            })
          }
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
      }
    })
  }

  NewInputValueChange(event: any, options: 'estate' | 'divisi'  | 'year') {
    switch (options) {
      case 'estate':
        break;
      case 'divisi':
        this.myNewCurahHujanService.currDate = new CurrDateClass(new Date())
        this.selectedYearKeys = [0];
        this.myAppService.defCompany.setSelected(
          this.myAppService.company,
          this.myAppService.defCompany.comp_est,
          this.myAppService.defCompany.divisi);
        console.log("=================defCompany", this.myAppService.defCompany);
        this.RefreshSummaryCurahHujan()
        break;
        case 'year':
          break;
    }
  }

  NewGridSelectedChange(event: any, options: 'summary' | 'daily' | 'monthly') {
    this.myNewCurahHujanService.currDate = new CurrDateClass(new Date(this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]]._id.toString() + ',1' + ',1'));
    this.minDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month - 1, 1);
    this.maxDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month, 0);
    switch (options) {
      case 'summary':
        if(this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly.length > 0) {
          this.selectedMonthKeys[0] = 0;
          let param = {
            collectionName: this.myAppService.databases.curah_hujan,
            query: {_id: this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly[0]._id}
          }
          console.log("=================param NewGridSelectedChange", param, this.myNewCurahHujanService.currDate);

          this.isLoadingGrid.grid3 = true;
          this.myNewCurahHujanService.FindCurahHujanBy_id(param).subscribe({
            next: (value: any) => {
              this.newCurahHujan = value;
              this.selectedMonthKeys = [0];
              this.selectedDailyKeys = [0];
            },
            error: error => {
              console.log(error);
            },
            complete: () => {
              this.isLoadingGrid.grid3 = false;
            }
          })

        } else {
          // console.log('No Monthly Data ................');
          this.newCurahHujan = new NewCurahHujanClass(this.myAppService.defCompany, this.myNewCurahHujanService.currDate);
          this.selectedMonthKeys = [];
          this.selectedDailyKeys = [];
        }
        break;
      case 'monthly':
        this.myNewCurahHujanService.currDate = new CurrDateClass(new Date(this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]]._id.toString() + ',' +
          this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly[this.selectedMonthKeys[0]].bulan.toString() + ',1'));
        this.minDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month - 1, 1);
        this.maxDate = new Date(this.myNewCurahHujanService.currDate.year, this.myNewCurahHujanService.currDate.month, 0);
        let param = {
          collectionName: this.myAppService.databases.curah_hujan,
          query: {_id: this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly[this.selectedMonthKeys[0]]._id}
        }
        this.isLoadingGrid.grid3 = true;
        this.myNewCurahHujanService.FindCurahHujanBy_id(param).subscribe({
          next: (value: any) => {
            this.newCurahHujan = value;
            this.selectedDailyKeys = [0];
          },
          error: error => {
            console.log(error);
          },
          complete: () => {
            this.isLoadingGrid.grid3 = false;
          }
        })
        break;
      case 'daily':
        break;
    }
  }

  OnNewDialogClose() {
    this.showAddRow = false
  }

  OnAddNewCurahHujan() {
    this.myButton.save.text = 'Add';
    // this.showAddRow = true;
    this.headerUpdate = 'New Curah Hujan';
    console.log("=================Curr Date Input", this.myNewCurahHujanService.currDate);
    this.RefreshSummaryCurahHujan();
    this.showAddData = true;
    this.dailyDataUpdate = new curahHujanItemsClass();
  }

  OnEditNewCurahHujan() {
    this.myButton.save.text = 'Update';
    this.headerUpdate = 'Update Curah Hujan';
    this.showAddRow = true;
    this.dailyDataUpdate = new curahHujanItemsClass(this.newCurahHujan.curah_hujan[this.selectedDailyKeys[0]]);

  }

  OnRemoveNewCurahHujan() {
    const indexToRemove = this.selectedDailyKeys[0];
    if (indexToRemove !== undefined && indexToRemove >= 0) {
      this.newCurahHujan.curah_hujan.splice(indexToRemove, 1);

      if(this.newCurahHujan.curah_hujan.length > 0) {
        this.newCurahHujan.tot_curah = 0;
        this.newCurahHujan.tot_hari = 0;
        this.newCurahHujan.curah_hujan.forEach(value =>{
          this.sumCurahHujan(this.newCurahHujan);
          this.SaveUpdateCurahHujan();
        })
        // this.selectedDailyKeys = [0];
      } else{
        let param = {
          collectionName: this.myAppService.databases.curah_hujan,
          _id: this.newCurahHujan._id
        }
        this.myNewCurahHujanService.DeleteCurahHujan(param).subscribe({
          next: (value: any) => {
            this.myAppService.toastMsg.SetValue('warning', ['Delete Success', 'Data sudah di hapus'], 1500, true)
            console.log('Delete Success');
            this.RefreshSummaryCurahHujan();
          },
          error: error => {
            console.log(error);
          },
          complete: () => {
          }
        })
        this.selectedDailyKeys = [];
      }
    }
  }

  OnDateChange(event: any) {
    console.log('OnDateChange: ', event);
    this.RefreshSummaryCurahHujan();
    console.log("=================list Month", this.myNewCurahHujanService.listSummaryNewCurahHujan[this.selectedYearKeys[0]].monthly);

  }

  OnDialogSubmit() {
    switch (this.myButton.save.text) {
      case 'Add':
      {
        let date = this.dailyDataUpdate.date;
        this.myNewCurahHujanService.currDate = new CurrDateClass(date);
        this.RefreshSummaryCurahHujan();
        console.log("=================currDate", this.myNewCurahHujanService.currDate);

      }
        break;
      case 'Save':
      {
        const newItem = this.dailyDataUpdate;
        this.newCurahHujan.curah_hujan.push(newItem);
        this.sumCurahHujan(this.newCurahHujan, newItem);
      }
        break;
      case 'Update':
        this.newCurahHujan.curah_hujan[this.selectedDailyKeys[0]] = this.dailyDataUpdate;
        this.sumCurahHujan(this.newCurahHujan, this.dailyDataUpdate);
        this.SaveUpdateCurahHujan();
        break;
    }
    this.myAppService.toastMsg.SetValue('info', ['Save Or Update Success', ''], 1500, true)


  }

  private SaveUpdateCurahHujan() {
    this.showAddRow = false
    this.isLoadingGrid = new LoadingGridClass(true);
    let param = {
      collectionName: this.myAppService.databases.curah_hujan,
      document: this.newCurahHujan,
      filter: {id: this.newCurahHujan.id}
    }
    this.myNewCurahHujanService.SaveUpdateNewCurahHujan(param)
      .subscribe({
        next: (value: any) => {
          this.RefreshSummaryCurahHujan();
        },
        error: error => {
          console.log(error);
        },
        complete: () => {
          this.isLoadingGrid = new LoadingGridClass(false);
        }
      })
  }

  private sumCurahHujan(data: NewCurahHujanClass, changedItem?: curahHujanItemsClass) {
    data.tot_curah = data.curah_hujan.reduce((acc, item) => acc + item.jumlah, 0);
    this.newCurahHujan.curah_hujan = this.sortDailyItems(this.newCurahHujan.curah_hujan);
    this.newCurahHujan.tot_hari = data.curah_hujan.length;
    if(changedItem) {
      const newIndex = this.newCurahHujan.curah_hujan.findIndex(item => item === changedItem);
      if (newIndex > -1) {
        this.selectedDailyKeys = [newIndex];
      }
    }

  }


  private sortDailyItems(items: curahHujanItemsClass[]): curahHujanItemsClass[] {
    return [...items].sort((a, b) => {
      // Ensure we are comparing actual Date objects
      const dateA: number = new Date(a.date!).getDate();
      const dateB: number = new Date(b.date!).getDate();

      // Compare the timestamps of the dates
      return dateA - dateB;
    });
  }

  toggleWindow(event: any, _action: boolean) {
    console.log('Close Window: ');
    // event === 'close' ? this.close.emit() : null;
  }


}

class cekStatus {
  isMonthlyData: boolean;
  isDailyData: boolean;
  indexYear: number;
  indexMonth: number;
  indexDaily: number;
  constructor() {
    this.isMonthlyData = false;
    this.isDailyData = false;
    this.indexYear = -1;
    this.indexMonth = -1;
    this.indexDaily = -1;
  }
}

/**
 * Tinggal Save data dan update datanya  ====> Sudah Ok
 * diingatkan bila data di daily hanya tinggal satu dan di delete perhatikan efeknya ====> Sudah OK
 * data bisa di insert dan di update ya ======> Sudah ok
 * id masih kurang tahun dan bulannya ===== Sudah Ok
 */


