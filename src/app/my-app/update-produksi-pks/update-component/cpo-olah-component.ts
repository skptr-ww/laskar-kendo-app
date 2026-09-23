import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {CurrDateClass, ValueSelectedClass} from '../../../my-app.class';
import {MyProdPksService} from '../my-prod-pks.service';
import {FormArray, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-cpo-olah-component',
  standalone: false,
  template: `
    <form [formGroup]="myProdPksService.frmProdPksOlah">
      <kendo-card orientation="vertical" width="100%" class="sh-icon">
        <kendo-card-header>
          <div class="ft-header-monserrat-18 text-orange-500 sh-text">CPO OLAH</div>
        </kendo-card-header>
        <kendo-card-body>
          <div class="" formGroupName="cpo">
            <button kendoButton class="sh-icon" themeColor="warning" type="button" (click)="ButtonAction('addStorage', -1)">Add Storage</button>
            <section id="storage-section" formArrayName="storage">
              @for (stor of myProdPksService.storageFormArray.controls; track stor.get('id')?.value || $index; let i = $index) {
                <div class="flex justify-end">
                  <button class="p-1 cursor-pointer" title="Remove Storage" kendoTooltip (click)="ButtonAction('removeStorage', i)">
                    <svg class="w-6 h-6 text-gray-800 dark:text-orange-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 9-6 6m0-6 6 6m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                    </svg>
                  </button>
                </div>
                <div [formGroupName]="i" class="border border-b-gray-400 p-5 rounded-sm sh-box mb-5">
                  <div class="grid xl:grid-cols-2 lg:grid-cols2 md:grid-cols-2 sm:grid-cols-1 gap-4">
                    <div class="form-field">
                      <label class="ft-monserrat-14 sh-text text-orange-500">ID Storage {{i+1}}</label>
                      <kendo-dropdownlist
                        [data]="listStorage"
                        textField="label"
                        valueField="value"
                        [valuePrimitive]="true"
                        formControlName="id"
                        class="sh-icon ft-monserrat-14">
                      </kendo-dropdownlist>
                    </div>
                    <div class="form-field">
                      <label class="ft-monserrat-14 sh-text text-orange-500">Stok CPO</label>
                      <kendo-numerictextbox
                        formControlName="stok"
                        [min]="0"
                        class="sh-icon  ft-monserrat-14"
                        (change)="InputValueChange('stok', i)"
                        format="n0"
                        [spinners]="false">
                        <ng-template kendoSuffixTemplate>
                          <kendo-textbox-separator></kendo-textbox-separator>
                          <span class="p-1 ft-inter-14 text-green-500 font-bold sh-text">Kg</span>
                        </ng-template>
                      </kendo-numerictextbox>
                    </div>
                    <div class="form-field">
                      <label class="ft-monserrat-14 sh-text text-orange-500">ALB</label>
                      <kendo-numerictextbox
                        formControlName="alb"
                        [min]="0"
                        class="sh-icon ft-monserrat-14"
                        [spinners]="false"
                        format="n2">
                        <ng-template kendoSuffixTemplate>
                          <kendo-textbox-separator></kendo-textbox-separator>
                          <span class="p-1 ft-inter-14 text-green-500 font-bold sh-text">%</span>
                        </ng-template>
                      </kendo-numerictextbox>
                    </div>
                    <div class="form-field">
                      <label class="ft-monserrat-14 sh-text text-orange-500">Air</label>
                      <kendo-numerictextbox
                        formControlName="air" [min]="0"
                        class="sh-icon ft-monserrat-14"
                        [spinners]="false"
                        format="n2">
                        <ng-template kendoSuffixTemplate>
                          <kendo-textbox-separator></kendo-textbox-separator>
                          <span class="p-1 ft-inter-14 text-green-500 font-bold sh-text">%</span>
                        </ng-template>
                      </kendo-numerictextbox>
                    </div>
                  </div>
                </div>
              }
            </section>
            <div class="text-center">
              <span class="text-orange-500 fmonserrat-400 text-3xl sh-text">{{ myProdPksService.frmProdPksOlah.get(['cpo','total_stok'])?.value | number: '0.0-0'}}</span>&nbsp;&nbsp;
              <span class="text-blue-300 fmontserrat-400 text-2xl sh-text">Kg</span>
            </div>
            <div class="grid xl:grid-cols-2 lg:grid-cols2 md:grid-cols-2 sm:grid-cols-1 gap-4 mt-3">
              <div class="">
                <label class="ft-monserrat-14 sh-text text-orange-500">Sales CPO</label>
                <div class="mt-1">
                    <kendo-numerictextbox formControlName="sales" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n0">
                      <ng-template kendoSuffixTemplate>
                        <kendo-textbox-separator></kendo-textbox-separator>
                        <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">Kg</span>
                      </ng-template>
                    </kendo-numerictextbox>
                </div>
              </div>
              <div class="form-field">
                <label class="ft-monserrat-14 sh-text text-orange-500">Catatan</label>
                <kendo-textarea formControlName="note" class="ft-monserrat-14 sh-icon"></kendo-textarea>
              </div>
            </div>
          </div>


        </kendo-card-body>
      </kendo-card>
    </form>
  `,
  styleUrls: ['../main-update-produksi-pks/main-update-produksi-pks.css']
})
export class CpoOlahComponent implements OnInit, OnChanges{
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date());
  public listStorage: ValueSelectedClass[] = []

  constructor(
    public myProdPksService: MyProdPksService
  ) {
    myProdPksService.RefreshOptionsStorage().subscribe((data: ValueSelectedClass[]) => {
      this.listStorage = data.slice();
      console.log('listStorage', this.listStorage);
    })
  }

  ngOnInit(): void {
    console.log('cpo-olah-component');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currDate'] && !changes['currDate'].firstChange) {
      // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
      console.log('currDate berubah');
      this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
    }
  }

  InputValueChange(options: 'stok' | 'alb' | 'air', index: number): void {
    switch(options) {
      case 'stok':
        console.log('stok', this.myProdPksService.frmProdPksOlah.get('cpo.storage')?.value);
        let totalStok = 0;
        this.storControls.forEach((stor, i) => {
          totalStok += stor.get('stok')?.value || 0;
        })
        this.myProdPksService.frmProdPksOlah.get('cpo.total_stok')?.setValue(totalStok);
        break;
    }
  }

  ButtonAction(options: 'addStorage' | 'removeStorage', index: number): void {
    switch(options) {
      case 'addStorage':
        this.myProdPksService.AddStorageForm();
        console.log('addStorage', this.myProdPksService.frmProdPksOlah.get('cpo.storage')?.value);
        break;
      case 'removeStorage':
        this.myProdPksService.RemoveStorageForm(index);
        break;
    }
  }

  get storControls(): FormGroup[] {
    return (this.myProdPksService.frmProdPksOlah.get('cpo.storage') as FormArray).controls as FormGroup[];
  }


}
