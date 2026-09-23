import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {MyProdPksService} from '../my-prod-pks.service';
import {CurrDateClass} from '../../../my-app.class';
import {FormArray} from '@angular/forms';
import {plusIcon} from '@progress/kendo-svg-icons';

@Component({
  selector: 'app-pks-olah-component',
  standalone: false,
  template: `
   <section id="pks-olah">
     <form [formGroup]="myProdPksService.frmProdPksOlah" appSkipTabOnReadonly>
       <kendo-card orientation="vertical" width="100%" class="sh-icon">
         <kendo-card-header>
           <div class="ft-header-monserrat-18 text-blue-300 sh-text">PKS OLAH</div>
         </kendo-card-header>
         <kendo-card-body>
           <div class="grid xl:grid-cols-2 lg:grid-cols2 md:grid-cols-2 sm:grid-cols-1 gap-4">
             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">TBS Sebelumnya</label>
               <kendo-numerictextbox formControlName="tbs_prev" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n0" (valueChange)="InputValueChange('tbs-sisa')">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">Kg</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>

             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">TBS Trima</label>
               <kendo-numerictextbox formControlName="tbs_trma" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n0" (valueChange)="InputValueChange('tbs-sisa')">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">Kg</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>
             <div class="form-field">
               <div class="mt-2 text-center" title="Total TBS" kendoTooltip>
                 <span class="text-orange-500 fmontserrat-500 text-3xl sh-text">
                   {{
                     myProdPksService.frmProdPksOlah.get('tbs_prev')?.value +
                     myProdPksService.frmProdPksOlah.get('tbs_trma')?.value | number: '0.0-0'
                   }}
                 </span>
                 <span class="text-blue-300 fmontserrat-500 text-2xl sh-text">Kg</span>
               </div>
             </div>
             <div class="form-field">
               <div class="mt-2 text-center" title="TBS Sisa" kendoTooltip>
                 <span class="text-orange-500 fmontserrat-500 text-3xl sh-text">
                   {{
                     myProdPksService.frmProdPksOlah.get('tbs_sisa')?.value | number: '0.0-0'
                   }}
                 </span>
                 <span class="text-blue-300 fmontserrat-500 text-2xl sh-text">Kg</span>
               </div>
             </div>
             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">TBS Olah</label>
               <kendo-numerictextbox
                 formControlName="tbs_olah" [min]="0" (valueChange)="InputValueChange('rend-cpo')"
                 class="sh-icon ft-monserrat-14" [spinners]="false" format="n0">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">Kg</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>
             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">TBS Sisa</label>
               <kendo-numerictextbox
                 formControlName="tbs_sisa" [min]="0"
                 class="sh-icon ft-monserrat-14 "
                 [spinners]="false" format="n0"
                 [readonly]="true"
                 [style.backgroundColor]="'#B0BEC5'" [style.color]="'#424242'">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-gray-700 font-bold sh-text">Kg</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>


             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">CPO Produksi</label>
               <kendo-numerictextbox formControlName="cpo_prod" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n0" (valueChange)="InputValueChange('rend-cpo')">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">Kg</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>
             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">Rend. CPO</label>
               <kendo-numerictextbox
                 formControlName="cpo_rend" [min]="0"
                 class="sh-icon ft-monserrat-14"
                 [spinners]="false" format="n2"
                 [readonly]="true"
                 [style.backgroundColor]="'#B0BEC5'" [style.color]="'#424242'">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-gray-700 font-bold sh-text">%</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>

             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">ALB Produksi</label>
               <kendo-numerictextbox formControlName="alb_prod" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n2">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">%</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>
             <div class="form-field">
               <label class="ft-monserrat-14 sh-text text-green-500">Air</label>
               <kendo-numerictextbox formControlName="air_prod" [min]="0" class="sh-icon ft-monserrat-14" [spinners]="false" format="n2">
                 <ng-template kendoSuffixTemplate>
                   <kendo-textbox-separator></kendo-textbox-separator>
                   <span class="p-1 ft-inter-14 text-orange-500 font-bold sh-text">%</span>
                 </ng-template>
               </kendo-numerictextbox>
             </div>
           </div>

           <div class="mt-4" formArrayName="proses">
             <button kendoButton class="sh-icon" themeColor="warning" [svgIcon]="icon.plus" (click)="addProses()">Add Waktu Proses</button>
             <div class="border border-gray-400 rounded-sm mt-4 sh-icon p-5">
               @for(proses of prosesFormArray.controls; track proses.get('id')?.value || $index; let i = $index) {
                 <div class="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 gap-4 mb-3" [formGroupName]="i">
                   <div class="form-field">
                     <label class="ft-monserrat-14 sh-text text-green-500">Start</label>
                     <kendo-datetimepicker formControlName="start" class="sh-icon ft-monserrat-14" format="dd-MM-yyyy   HH:mm"></kendo-datetimepicker>
                   </div>
                   <div class="form-field">
                     <label class="ft-monserrat-14 sh-text text-green-500">End</label>
                     <kendo-datetimepicker formControlName="end" class="sh-icon ft-monserrat-14" format="dd-MM-yyyy   HH:mm"></kendo-datetimepicker>
                   </div>

                   <div class="form-field">
                     <div class="flex justify-between items-center">
                       <label class="ft-monserrat-14 sh-text text-green-500">Note</label>
                       <!--                      <span>X</span>-->
                       <button type="button" class="text-red-500 hover:text-red-700 cursor-pointer" title="delete" kendoTooltip (click)="removeProses(i)">
                         <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                           <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                         </svg>
                       </button>
                     </div>
                     <kendo-textbox formControlName="note" class="sh-icon ft-monserrat-14"></kendo-textbox>
                   </div>
                 </div>
               }
             </div>
           </div>


           <div class="form-field mt-4 sh-icon">
             <label class="ft-monserrat-14 sh-text text-green-500">Catatan</label>
             <kendo-textarea formControlName="note" class="ft-monserrat-14 sh-icon"></kendo-textarea>
           </div>

         </kendo-card-body>
       </kendo-card>
       </form>
   </section>
  `,
  styleUrls: ['../main-update-produksi-pks/main-update-produksi-pks.css']
})
export class PksOlahComponent implements OnInit{

  public icon = {
    plus: plusIcon
  }

  constructor(
    public myProdPksService: MyProdPksService
  ) {
      myProdPksService.frmProdPksOlah.get('id')?.setValue(this.myProdPksService.currDate.strDate);
  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['currDate'] && !changes['currDate'].firstChange) {
  //     // Jika currDate berubah dan ini bukan perubahan pertama (firstChange=false)
  //     console.log('currDate berubah');
  //     this.myProdPksService.frmProdPksOlah.get('tgl')?.setValue(this.currDate.date);
  //   }
  // }

  ngOnInit(): void {
    console.log('pks-olah-component');
  }

  InputValueChange(options: 'tbs-olah' | 'rend-cpo' | 'tbs-sisa') {
    switch (options) {
      case 'tbs-olah':
        // Handle TBS Olah value change
        const total_tbs = this.myProdPksService.frmProdPksOlah.get('tbs_prev')?.value + this.myProdPksService.frmProdPksOlah.get('tbs_trma')?.value;
        const tbsOlahValue = this.myProdPksService.frmProdPksOlah.get('tbs_olah')?.value;
        const tbsSisaValue = total_tbs - tbsOlahValue;
        this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.setValue(tbsSisaValue);
        this.myProdPksService.frmProdPksOlah.get('cpo_rend')?.setValue(this.cpoRendemen);
        break;
        case 'rend-cpo':
          console.log('rendemen CPO')
          this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.setValue(this.tbsSisa);
          this.myProdPksService.frmProdPksOlah.get('cpo_rend')?.setValue(this.cpoRendemen);
          break;
      case 'tbs-sisa':
        this.myProdPksService.frmProdPksOlah.get('tbs_sisa')?.setValue(this.tbsSisa);
        break;
    }
  }

  get cpoRendemen(): number {
    if(this.myProdPksService.frmProdPksOlah.get('cpo_prod')?.value === 0) {
      return 0;
    } else {
      const cpoProd = this.myProdPksService.frmProdPksOlah.get('cpo_prod')?.value;
      const tbsOlah = this.myProdPksService.frmProdPksOlah.get('tbs_olah')?.value;
      return (cpoProd/tbsOlah)*100;
    }
  }

  get tbsSisa(): number {
    const tbsPrev = this.myProdPksService.frmProdPksOlah.get('tbs_prev')?.value;
    const tbsTrma = this.myProdPksService.frmProdPksOlah.get('tbs_trma')?.value;
    const tbsOlah = this.myProdPksService.frmProdPksOlah.get('tbs_olah')?.value;
    return tbsPrev + tbsTrma - tbsOlah;
  }

  get prosesFormArray(): FormArray {
    return this.myProdPksService.frmProdPksOlah.get('proses') as FormArray;
  }

  addProses(): void {
    console.log('prosesssss length', this.prosesFormArray.controls.length);
    this.myProdPksService.AddProsesForm();

  }

  removeProses(index: number): void {
    this.myProdPksService.RemoveProsesForm(index);
  }








}
