import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {CurrDateClass} from '../../../my-app.class';
import {MyProdPksService} from '../my-prod-pks.service';

@Component({
  selector: 'app-pk-olah-component',
  standalone: false,
  template: `
    <form [formGroup]="myProdPksService.frmProdPksOlah">
      <kendo-card orientation="vertical" width="100%" class="sh-icon">
        <kendo-card-header>
          <div class="ft-header-monserrat-18 text-green-500 sh-text">PK OLAH</div>
        </kendo-card-header>
        <kendo-card-body>
          <div class="" formGroupName="pk">
            <div class="grid xl:grid-cols-2 lg:grid-cols2 md:grid-cols-2 sm:grid-cols-1 gap-4">
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-blue-300">PK Produksi</label>
                <kendo-numerictextbox formControlName="pk_prod" [min]="0.00" class="ft-monserrat-14 sh-icon" [spinners]="false" format="n0" (valueChange)="InputValueChange('pk_rend', 0)">
                  <ng-template kendoSuffixTemplate>
                    <kendo-textbox-separator></kendo-textbox-separator>
                    <span class="p-1 ft-inter-14 text-blue-300 font-bold sh-text">Kg</span>
                  </ng-template>
                </kendo-numerictextbox>
              </div>
              <div class="form-field" appSkipTabOnReadonly>
                <label class="ft-monserrat-14 sh-text text-blue-300">Rend. PK</label>
                <kendo-numerictextbox
                  formControlName="pk_rend"
                  [min]="0"
                  class="ft-monserrat-14 sh-icon"
                  [readonly]="true"
                  [style.backgroundColor]="'#B0BEC5'" [style.color]="'#424242'"
                  [spinners]="false" [readonly]="true" format="n2">
                  <ng-template kendoSuffixTemplate>
                    <kendo-textbox-separator></kendo-textbox-separator>
                    <span class="p-1 ft-inter-14 text-gray-700 font-bold sh-text">%</span>
                  </ng-template>
                </kendo-numerictextbox>
              </div>
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-blue-300">Stok PK</label>
                <kendo-numerictextbox formControlName="pk_stok" [min]="0" class="ft-monserrat-14 sh-icon" [spinners]="false" format="n0">
                  <ng-template kendoSuffixTemplate>
                    <kendo-textbox-separator></kendo-textbox-separator>
                    <span class="p-1 ft-inter-14 text-blue-300 font-bold sh-text">Kg</span>
                  </ng-template>
                </kendo-numerictextbox>
              </div>
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-blue-300">Air</label>
                <kendo-numerictextbox formControlName="air" [min]="0" class="ft-monserrat-14 sh-icon" [spinners]="false" format="n2">
                  <ng-template kendoSuffixTemplate>
                    <kendo-textbox-separator></kendo-textbox-separator>
                    <span class="p-1 ft-inter-14 text-blue-300 font-bold sh-text">%</span>
                  </ng-template>
                </kendo-numerictextbox>
              </div>
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-blue-300">Kotoran</label>
                <kendo-numerictextbox formControlName="kot" [min]="0" class="ft-monserrat-14 sh-icon" [spinners]="false" format="n2">
                  <ng-template kendoSuffixTemplate>
                    <kendo-textbox-separator></kendo-textbox-separator>
                    <span class="p-1 ft-inter-14 text-blue-300 font-bold sh-text">%</span>
                  </ng-template>
                </kendo-numerictextbox>
              </div>
            </div>
            <div class="grid xl:grid-cols-2 lg:grid-cols2 md:grid-cols-2 sm:grid-cols-1 gap-4 mt-3">
              <div class="">
                <label class="ft-monserrat-14 sh-text text-blue-300">Sales Palm Kernel</label>
                <div class="mt-1">
                  <kendo-numerictextbox formControlName="sales" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n0">
                    <ng-template kendoSuffixTemplate>
                      <kendo-textbox-separator></kendo-textbox-separator>
                      <span class="p-1 ft-inter-14 text-blue-300 font-bold sh-text">Kg</span>
                    </ng-template>
                  </kendo-numerictextbox>
                </div>
              </div>
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-blue-300">Catatan</label>
                <kendo-textarea formControlName="note" class="ft-monserrat-14 sh-icon"></kendo-textarea>
              </div>
            </div>
          </div>
        </kendo-card-body>
      </kendo-card>
    </form>
  `,
  styleUrls: ['../main-update-produksi-pks/main-update-produksi-pks.css'],
})
export class PkOlahComponent implements OnInit, OnChanges{
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  constructor(
    public myProdPksService: MyProdPksService
  ) {

  }

  ngOnInit(): void {
    // Initialization logic here
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Change detection logic here
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      console.log('currDate berubah');
      this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
    }
  }

  InputValueChange(options: 'pk_rend' | 'pk_stok' | 'air' | 'kot', index: number): void {
    switch (options) {
      case 'pk_rend':
        if(this.myProdPksService.frmProdPksOlah.get('pk.pk_prod')?.value === 0) {
          this.myProdPksService.frmProdPksOlah.get('pk.pk_rend')?.setValue(0);
        }else {
          const pk_prod = this.myProdPksService.frmProdPksOlah.get('pk.pk_prod')?.value;
          const tbs_olah = this.myProdPksService.frmProdPksOlah.get('tbs_olah')?.value;
          const pk_rend = (pk_prod / tbs_olah) * 100;
          this.myProdPksService.frmProdPksOlah.get('pk.pk_rend')?.setValue(pk_rend);
        }
        break;
    }
  }

}
