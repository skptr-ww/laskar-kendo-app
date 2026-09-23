import {Component, OnInit} from '@angular/core';
import {MyAppService} from '../../../my-app.service';
import {ProductionService} from '../production.service';
import {DIVISI} from '../../../my-app.class';
import {
  arrowRotateCwIcon,
  chevronLeftIcon, chevronRightIcon,
  cleanOutlineIcon,
  fileAddIcon,
  minusIcon,
  pencilIcon,
  plusIcon,
  saveIcon
} from '@progress/kendo-svg-icons';

@Component({
  selector: 'app-delivery-tbs',
  standalone: false,
  templateUrl: './delivery-tbs.html',
  styleUrls: ['./delivery-tbs.css', '../../../../assets/css/loader.css'],
  styles: `
    .up {
      margin-top: -2px;
    }
  `,
  providers: [ProductionService]
})

export class DeliveryTbs implements OnInit{
  // public selectedKeysKbn: { [key: string]: any[] } = {};
  public icon = {
    plus: plusIcon, minus: minusIcon, fileAdd: fileAddIcon,
    pencil: pencilIcon, save: saveIcon, clean: cleanOutlineIcon,
    prev: chevronLeftIcon, next: chevronRightIcon, refresh: arrowRotateCwIcon
  };
  public optionsTab: tabActionClass[]
  buttonSaveStatus: string = 'Save';
  constructor (
    public myAppService: MyAppService,
    public myProdService: ProductionService
  ) {
    setTimeout(() => {
      this.myAppService.isLoading = false;
    }, 500);

    this.optionsTab = [
      {
        tabIndex: 0,
        tabTile: 'Update Delivery TBS & PKS',
        isSelected: true
      },
      {
        tabIndex: 1,
        tabTile: 'View Detail Delivery',
        isSelected: false
      },
      {
        tabIndex: 2,
        tabTile: 'View Detail TBS Olah',
        isSelected: false
      }
    ]
  }

  ngOnInit(): void {
    console.log('selectedKeyKbn +++++++', this.myProdService.selectedKeysKbn);
  }

  ClickTab(event: any){
    this.optionsTab.forEach((tab, idx) => {
      tab.isSelected = (idx === event.index);
    });

    // Trigger refresh data saat pindah ke tab View Detail Delivery
    if (event.index === 1) {
      // Panggil refresh, misal diambil dari myProdService
      this.myProdService.RefreshDailyDeliveryTbs();
    }

    console.log('event', event);
    console.log('optionsTab', this.optionsTab);
  }

  public GridSelectionChangeKbn(event: any, id: string, index: number) {
    Object.keys(this.myProdService.selectedKeysKbn).forEach(key => {
      if (key !== id) {
        this.myProdService.selectedKeysKbn[key] = [];    // Kosongkan selection grid lainnya
      }
    });
    this.myProdService.selectedKeysKbn[id] = [2];
    console.log('selectedKeyKbn +++++++', this.myProdService.selectedKeysKbn);

    // update array untuk yang spesifik saja
    this.myProdService.selectedKeysKbn[id] = [event.selectedRows[0].index];
    let data = event.selectedRows[0];
    // console.log('selectedKeysKbn', event.selectedRows[0].dataItem, '===== id', id);
    console.log('selectedKeysKbn event =============', event, 'key =====', this.myProdService.selectedKeysKbn, this.myProdService.selectedKeysKbn);

    let param = {
      collectionName: 'lsk-delivery-tbs',
      query: {
        _id: data.dataItem._id
      }
    }
    this.myProdService.GetQuerById(param).subscribe({
      next: (value: any) => {
        this.myProdService.frmDeliveryTbs = this.myProdService.CreateTbsDeliveryForm(value);

        // console.log('value', this.myProdService.frmDeliveryTbs.value);
        // this.myProdService.frmDeliveryTbs = value;
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
      }
    })

    // custom logic lain
  }

  RefreshDeliveryTbsKebun() {
    this.myProdService.RefreshDailyDeliveryTbs()
  }

  protected readonly DIVISI = DIVISI;
}


interface tabActionClass {
  tabIndex: number;
  tabTile: string;
  isSelected: boolean;
}

/**
 * id_pks bl;m dimasukkan dalam field deliveryTbsReport cek classnya
 */
