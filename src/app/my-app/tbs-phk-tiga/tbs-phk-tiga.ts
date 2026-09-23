import {Component} from '@angular/core';
import {MyAppService} from '../../my-app.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {CurrDateClass, MyButtonClass} from '../../my-app.class';
import {
  arrowRotateCwIcon,
  checkIcon, chevronLeftIcon, chevronRightIcon, cleanOutlineIcon,
  fileAddIcon, listLatinSmallIcon,
  minusIcon,
  pencilIcon,
  plusIcon,
  saveIcon,
  trashIcon,
  xIcon
} from '@progress/kendo-svg-icons';
import {DropDownFilterSettings} from '@progress/kendo-angular-dropdowns';
import {ListPhkKeTigaClass, TbsPhkTigaClass, TotalTbsPhkTigaClass} from './lsk-phk-tiga.class';
import {Router} from '@angular/router';


@Component({
  selector: 'app-tbs-phk-tiga',
  standalone: false,
  templateUrl: './tbs-phk-tiga.html',
  styleUrls: ['./tbs-phk-tiga.css', '../../my-app/my-grid-style.css'],
})
export class TbsPhkTiga {
  public frmTbsPhkTiga: FormGroup;
  public listSupplier: listSupplier[] = [];
  public formatDateTime = "dd MMMM yyyy    HH:mm";
  public myButton: MyButtonClass;
  public icon = {
    plus: plusIcon, minus: minusIcon, fileAdd: fileAddIcon,
    pencil: pencilIcon, save: saveIcon, clean: cleanOutlineIcon,
    list: listLatinSmallIcon, trash: trashIcon, x: xIcon, check: checkIcon,
    prev: chevronLeftIcon, next: chevronRightIcon, refresh: arrowRotateCwIcon
  };
  public isLoadingGrid1: boolean = false;
  public brt_nto: number = 0;
  public currDate: CurrDateClass;
  public isShowListSupplier: boolean = false;
  public selectedKeys: number[] = [];
  public listDataPhkTiga: ListPhkKeTigaClass[];
  public selectedGridPhkTigaKeys: number[] = [];
  public totalTbsPhkTiga: TotalTbsPhkTigaClass
  public iconStyle: string = 'w-6 h-6 text-green-500 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'

  constructor(
    public myAppService: MyAppService,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.getSupplier();
    this.myButton = new MyButtonClass();
    this.currDate = new CurrDateClass(new Date());
    // console.log('currDate =====', this.currDate);
    this.listDataPhkTiga = [];
    this.refreshListPhkTiga();
    this.totalTbsPhkTiga = new TotalTbsPhkTigaClass();
    this.frmTbsPhkTiga = this.resetForm();
  }

  private refreshListPhkTiga() {
    this.totalTbsPhkTiga = new TotalTbsPhkTigaClass();
    let param = {
      collectionName: 'lsk-prod-phk-3',
      filter: {
        tgl_str_msk: this.currDate.strDate,
      }
    }
    this.isLoadingGrid1 = true;
    this.http.post('/myCrude/get-list-phk-ke-tiga', param, {}).subscribe({
      next: (value: any) => {
        if (value.length === 0) {
          this.myAppService.isLoading = false;
          this.isLoadingGrid1 = false;
          this.listDataPhkTiga = [];
          this.totalTbsPhkTiga = new TotalTbsPhkTigaClass();
        } else {
          this.listDataPhkTiga = value.slice();
          this.myAppService.isLoading = false;
          this.isLoadingGrid1 = false;
          this.totalTbsPhkTiga = new TotalTbsPhkTigaClass(this.listDataPhkTiga);
        }
      }
    })
  }

  // public get supplierIds(): string[] {
  //   return this.listSupplier?.map(s => s.id) ?? [];
  // }

  private getSupplier() {
    // Simulate fetching supplier data; replace with actual service call
    this.http.get('/myCrude/get-supplier-phk-tiga').subscribe({
      next: (value: any) => {
        if (value.length === 0) {
          this.listSupplier = [];
        } else {
          this.listSupplier = value;
        }
      }, error: (error: any) => {
        this.myAppService.isLoading = false;
        console.error('Error fetching supplier data', error);
      }, complete: () => {
        setTimeout(() => {
          this.myAppService.isLoading = false;
        }, 500)
      }
    })
  }

  currentTimeHHmm(date?: Date): string {
    let d = new Date();
    if (date) d = new Date(date)
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  resetForm(data?: TbsPhkTigaClass): FormGroup {
    if (data) {
      data.tgl_msk = new Date(data.tgl_msk);
      data.tgl_kel = new Date(data.tgl_kel);
    }
    //console.log('========', data);
    return this.fb.group({
      _id: [data?._id ?? undefined],
      id_splr: [data?.id_splr ?? undefined, Validators.required],
      nm_splr: [data?.nm_splr ?? undefined, Validators.required],
      tgl_msk: [data?.tgl_msk ?? this.currDate.date, Validators.required],
      tgl_msk_str: [data?.tgl_msk_str ?? this.currDate.dateToStr],
      tgl_str_msk: [data?.tgl_str_msk ?? this.currDate.strDate],
      tgl_kel: [data?.tgl_kel ?? this.currDate.date, Validators.required],
      tgl_kel_str: [data?.tgl_kel_str ?? this.currDate.dateToStr],
      ve_id: [data?.ve_id ?? undefined, Validators.required],
      drv_nm: [data?.drv_nm ?? undefined, Validators.required],
      brt_brto: [data?.brt_brto ?? 0, Validators.required],
      brt_tra: [data?.brt_tra ?? 0, Validators.required],
      brt_nto: [data?.brt_nto ?? 0, Validators.required],
      sort_kg: [data?.sort_kg ?? 0, Validators.required],
      sort_pr: [data?.sort_pr ?? 0, Validators.required],
      no_spb_pks: [data?.no_spb_pks ?? undefined, Validators.required],
      no_spb_splr: [data?.no_spb_splr ?? undefined, Validators.required],
      pot_wjb: this.fb.group({
        kg: [data?.pot_wjb?.kg ?? 0, Validators.required],
        pr: [data?.pot_wjb?.pr ?? 0, Validators.required],
      }),
      pot_air: this.fb.group({
        kg: [data?.pot_air?.kg ?? 0, Validators.required],
        pr: [data?.pot_air?.pr ?? 0, Validators.required],
      }),
      pot_ktrn: this.fb.group({
        kg: [data?.pot_ktrn?.kg ?? 0, Validators.required],
        pr: [data?.pot_ktrn?.pr ?? 0, Validators.required],
      }),
      pot_dll: this.fb.group({
        kg: [data?.pot_dll?.kg ?? 0, Validators.required],
        pr: [data?.pot_dll?.pr ?? 0, Validators.required],
      }),
      rp_per_kg: [data?.rp_per_kg ?? 0],
      tot_rp: [data?.tot_rp ?? 0],
      tgl_bayar: [data?.tgl_bayar ?? null],
      year: [data?.year ?? this.currDate.year],
      note: [data?.note ?? undefined],
    })
  }

  public OnSelectionChange(event: any, grid: 'supplier' | 'listPhjkTiga') {
    switch (grid) {
      case 'supplier':
        let value = event.selectedRows[0].dataItem;
        this.frmTbsPhkTiga.get('id_splr')?.setValue(value.id);
        this.frmTbsPhkTiga.get('nm_splr')?.setValue(value.name);
        this.isShowListSupplier = false;
        break;
      case 'listPhjkTiga':

        break;

    }

  }

  InputValueChange(event: any, options: 'no_spb' | 'brt_brto' | 'tgl_msk' | 'tgl_kel' | 'prev' | 'next' | 'refresh') {
    //console.log('options ===== from $event', options, event)
    switch (options) {
      case 'no_spb':
        // console.log('no spb =====', this.frmTbsPhkTiga.get('no_spb_pks')?.value);
        this.frmTbsPhkTiga.get('no_spb_splr')?.setValue(this.frmTbsPhkTiga.get('no_spb_pks')?.value);
        break;
      case 'brt_brto':
        // let value = 0;
        // value = this.frmTbsPhkTiga.get('brt_brto')?.value - this.frmTbsPhkTiga.get('brt_tra')?.value - this.frmTbsPhkTiga.get('sort_kg')?.value;
        // this.frmTbsPhkTiga.patchValue({brt_nto: value});
        // this.brt_nto = value;
        const brt_nto =
          (this.frmTbsPhkTiga.get('brt_brto')?.value || 0) -
          (this.frmTbsPhkTiga.get('brt_tra')?.value || 0) -
          (this.frmTbsPhkTiga.get('sort_kg')?.value || 0);
        this.frmTbsPhkTiga.patchValue({brt_nto});
        this.brt_nto = brt_nto;

        break;
      case 'tgl_msk':
        // console.log('tgl masuk =====', this.frmTbsPhkTiga.get('tgl_msk')?.value);
        this.currDate = new CurrDateClass(event, true);
        this.frmTbsPhkTiga.get('tgl_msk')?.setValue(event);
        this.frmTbsPhkTiga.get('tgl_msk_str')?.setValue(this.currDate.dateToStr);
        this.frmTbsPhkTiga.get('tgl_kel')?.setValue(event);
        this.frmTbsPhkTiga.get('tgl_kel_str')?.setValue(this.currDate.dateToStr);
        this.frmTbsPhkTiga.get('tgl_str_msk')?.setValue(this.currDate.strDate);
        this.refreshListPhkTiga();
        break;
      case 'tgl_kel':
        let _currDate = new CurrDateClass(this.frmTbsPhkTiga.get('tgl_kel')?.value, true);
        this.frmTbsPhkTiga.get('tgl_kel')?.setValue(_currDate.date);
        this.frmTbsPhkTiga.get('tgl_kel_str')?.setValue(_currDate.dateToStr);
        break;
      case "next":
        this.currDate.nextDate();
        this.frmTbsPhkTiga = this.resetForm();
        this.refreshListPhkTiga();
        break;
      case "prev":
        this.currDate.prevDate();
        this.frmTbsPhkTiga = this.resetForm();
        this.refreshListPhkTiga();
        break;
      case "refresh":
        this.refreshListPhkTiga();
        this.myButton = new MyButtonClass();
        this.selectedGridPhkTigaKeys = [];
    }
  }

  _InputPotonganChange(event: any, satuan: string, type: 'wjb' | 'air' | 'ktrn' | 'dll') {
    const _brt_nto = this.frmTbsPhkTiga.get('brt_brto')?.value - this.frmTbsPhkTiga.get('brt_tra')?.value;
    const keyMap = {
      'wjb': 'pot_wjb',
      'air': 'pot_air',
      'ktrn': 'pot_ktrn',
      'dll': 'pot_dll'
    };

    const potKey = keyMap[type];
    const subKey = satuan === 'kg' ? 'pr' : 'kg';
    const value = satuan === 'kg'
      ? (event / _brt_nto) * 100
      : _brt_nto * (event / 100);

    this.frmTbsPhkTiga.get([potKey, subKey])?.patchValue(value);


    const kgFields = ['pot_wjb', 'pot_air', 'pot_ktrn', 'pot_dll'];
    const totalKg = kgFields.reduce((sum, key) => sum + (this.frmTbsPhkTiga.get([key, 'kg'])?.value || 0), 0);
    this.frmTbsPhkTiga.get('sort_kg')?.setValue(totalKg);


    const prFields = ['pot_wjb', 'pot_air', 'pot_ktrn', 'pot_dll'];
    const sumPr = prFields.reduce((total, key) => total + (this.frmTbsPhkTiga.get([key, 'pr'])?.value || 0), 0);
    // const avgPr = sumPr / prFields.length;
    // const avgPr = sumPr;

    this.frmTbsPhkTiga.get('sort_pr')?.setValue(sumPr);
    this.frmTbsPhkTiga.get('brt_nto')?.patchValue(
      _brt_nto - totalKg);

    let note_wjb: string = '';
    let note_air: string = '';
    let note_ktrn: string = '';
    let note_ptglain: string = '';

    if(this.frmTbsPhkTiga.get(['pot_wjb', 'pr'])?.value > 0) {
      note_wjb = 'Potongan Wajib ' + Math.round((this.frmTbsPhkTiga.get(['pot_wjb', 'pr'])?.value || 0) * 10) / 10 + '%, ';
    }
    if(this.frmTbsPhkTiga.get(['pot_air', 'pr'])?.value > 0) {
      note_air = 'Potongan Air ' + Math.round((this.frmTbsPhkTiga.get(['pot_air', 'pr'])?.value || 0) * 10) / 10 + '%, ';
    }
    if(this.frmTbsPhkTiga.get(['pot_ktrn', 'pr'])?.value > 0) {
      note_ktrn = 'Potongan sampah/kotoran ' + Math.round((this.frmTbsPhkTiga.get(['pot_ktrn', 'pr'])?.value || 0) * 10) / 10 + '%, ';
    }
    if(this.frmTbsPhkTiga.get(['pot_dll', 'pr'])?.value > 0) {
      note_ptglain = 'Potongan lain-lain ' + Math.round((this.frmTbsPhkTiga.get(['pot_dll', 'pr'])?.value || 0) * 10) / 10 + '% ';
    }

    // console.log('Potongan =====', note_wjb, note_air, note_ktrn, note_ptglain);
    this.frmTbsPhkTiga.get('note')?.setValue(note_wjb + note_air + note_ktrn + note_ptglain);
  }

  // When ID supplier changes (from autocomplete), auto-fill supplier name
  onSupplierIdChanged(id: string): void {
    // console.log('Supplier ID changed:', id);
    const found = this.listSupplier?.find(s => s.id === id);
    if (found) {
      this.frmTbsPhkTiga.patchValue({nm_splr: found.name});
    } else {
      // If no match, clear the supplier name to avoid stale value
      this.frmTbsPhkTiga.patchValue({nm_splr: undefined});
    }
  }

  private onClear() {
    this.frmTbsPhkTiga = this.resetForm();
    this.selectedGridPhkTigaKeys = [];
    this.isLoadingGrid1 = false;
    this.myAppService.isLoading = false;
    this.myButton = new MyButtonClass();
  }

  public MyButtonAction(action: 'save' | 'update' | 'clear' | 'delete' | 'edit') {
    this.myAppService.isLoading = true;
    let dataSelected = null;
    if (action === 'save') {
      if (this.myButton.save.text == 'Save') {
        action = 'save';
      } else {
        action = 'update';
      }
    }
    let param: any = {};
    switch (action) {
      case 'save':
        this.isLoadingGrid1 = true;
        param = {
          collectionName: 'lsk-prod-phk-3',
          filter: {_id: undefined},
          document: this.frmTbsPhkTiga.value
        }
        this.http.put('/myApp/insert-one', param).subscribe({
          next: (value: any) => {
          }, error: (error: any) => {
            // console.error('Error inserting data', error);
          }, complete: () => {
            this.frmTbsPhkTiga = this.resetForm();
            this.isLoadingGrid1 = false;
            this.myAppService.isLoading = false;
            this.refreshListPhkTiga();
          }
        })
        break;
      case "update":
        //console.log('Update data');
        //console.log('Update data');
        dataSelected = this.listDataPhkTiga[this.selectedGridPhkTigaKeys[0]];
        this.isLoadingGrid1 = true;
        param = {
          collectionName: 'lsk-prod-phk-3',
          filter: {_id: dataSelected._id},
          document: this.frmTbsPhkTiga.value
        }
        //console.log('Param =====', param);
        this.http.put('/myApp/update-one', param).subscribe({
          next: (value: any) => {
          }, error: (error: any) => {
            console.error('Error updating data', error);
          }, complete: () => {
            this.isLoadingGrid1 = false;
            this.myAppService.isLoading = false;
            this.refreshListPhkTiga();
          }
        })
        break;
      case 'clear':
        this.onClear();
        break;
      case "edit":
        dataSelected = this.listDataPhkTiga[this.selectedGridPhkTigaKeys[0]];
        this.http.post('myApp/find-by-query', {
          collectionName: 'lsk-prod-phk-3',
          query: {_id: dataSelected._id}
        }).subscribe({
          next: (value: any) => {
            this.frmTbsPhkTiga = this.resetForm(value);
            //console.log('Data found:', this.frmTbsPhkTiga.value);
          }, error: (error: any) => {
            console.error('Error finding data', error);
          }, complete: () => {
            this.myAppService.isLoading = false;
            this.myButton.SetUpdate();
          }
        });
        break;
      case 'delete':
        this.myAppService.isLoading = false;
        dataSelected = this.listDataPhkTiga[this.selectedGridPhkTigaKeys[0]];
        this.http.delete('/myApp/delete-one/lsk-prod-phk-3/' + dataSelected._id).subscribe({
          next: (value: any) => {
          }, error: (error: any) => {
          }, complete: () => {
            this.frmTbsPhkTiga = this.resetForm();
            this.refreshListPhkTiga();
          }
        })
        break;
    }
  }

  public idBlokfilterSettings: DropDownFilterSettings = {
    caseSensitive: false,
    operator: "contains",
  };

  public ClickHome() {
    this.router.navigate(['/production', 'dashboard']);
  }

  // Format input with thousand separators (comma) while keeping numeric value in the form control
  onThousandSeparatedInput(controlName: 'brt_brto' | 'brt_tra', event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input) {
      return;
    }

    // Keep cursor position reference
    const prevLen = input.value.length;
    const prevPos = input.selectionStart ?? prevLen;

    // Remove all non-digits
    const digitsOnly = (input.value || '').replace(/[^0-9]/g, '');

    // Avoid leading zeros issues, but allow 0
    const normalized = digitsOnly.replace(/^0+(\d)/, '$1');

    // Parse number
    const num = normalized.length ? Number(normalized) : 0;

    // Format with commas (e.g., 123,456)
    const formatted = normalized.length ? num.toLocaleString('en-US') : '';

    // Update input's displayed value without breaking Angular binding
    input.value = formatted;

    // Update the form control with pure number
    this.frmTbsPhkTiga.patchValue({[controlName]: num});

    // Try to restore caret position approximately
    const newLen = formatted.length;
    const delta = newLen - prevLen;
    const newPos = Math.max(0, Math.min(newLen, prevPos + delta));
    try {
      input.setSelectionRange(newPos, newPos);
    } catch {
    }
  }

  protected readonly checkIcon = checkIcon;
  protected readonly xIcon = xIcon;
  protected readonly trashIcon = trashIcon;
}

class listSupplier {
  _id: string;
  id: string;
  label: string;
  name: string;

  constructor() {
    this._id = '';
    this.id = '';
    this.label = '';
    this.name = '';
  }
}

