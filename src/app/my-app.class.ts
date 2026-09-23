import {ButtonThemeColor} from '@progress/kendo-angular-buttons';

export const MATERIAL = ["DxP 540", "TEHMBA Mr Gano", "SRIWIJAYA-1", "SRIWIJAYA-2", "SRIWIJAYA-3", "SRIWIJAYA-5", "SPRING", "VERDANT SELECT", "SUPER GEEN"]
export const DIVISI: string[] = ["Gunung Makmur Satu", "Gunung Makmur Dua", "Gunung Makmur Tiga"];

export class TextMsg {
  text: string;
  style: string;
  constructor(_text: string, _style: string = 'success') {
    this.text = _text;
    this.style = _style;
  }
}

/**
 * company Class
 */
export class CompanySelectedClass {
  comp_id: string;
  comp_est: string;
  divisi: string;
  comp_name: string;
  indexEst: number;
  indexDiv: number;
  id: string;

  constructor() {
    this.comp_id = 'LSK-01';
    this.comp_est = 'GME';
    this.divisi = 'gms';
    this.comp_name = 'PT. LARAS ASTRA KARTIKA';
    this.indexEst = 0;
    this.indexDiv = 0;
    this.id = 'LSK-01GMEgms';
  }

  public SetId(_company: CompanyClass): string {
    this.id = _company.comp_id + _company.estate[this.indexEst].value + _company.estate[this.indexEst].divisi[this.indexDiv].value;
    this.comp_est = _company.estate[this.indexEst].value;
    this.divisi = _company.estate[this.indexEst].divisi[this.indexDiv].value;
    return this.id;
  }

  public setSelected(_company: CompanyClass, _compEst: string, _divisi: string): void {
    this.comp_est = _compEst
    this.divisi = _divisi;
    this.indexEst = _company.estate.findIndex(est => est.value === _compEst);
    this.indexDiv = _company.estate[this.indexEst].divisi.findIndex(div => div.value === _divisi);
    this.SetId(_company);
  }
}

class DivisiClass {
  label: string;
  value: string;
  astn: string[];
  mdr_pn: string[];
  krni_pn: string[];
  mdr_trp: string[];

  constructor() {
    this.label = 'Gunung Makmur Satu';
    this.value = 'gms';
    this.astn = ['Muhammad Nahri'];
    this.mdr_pn = ['Sukiman', 'Indra'];
    this.krni_pn = ['Hendra'];
    this.mdr_trp = ['Tompu'];
  }
}

export class EstateClass {
  id: string;
  label: string;
  value: string;
  mngr: string[];
  hp: string;
  divisi: DivisiClass[];

  constructor() {
    this.id = 'GME';
    this.label = 'Gunung Makmur Estate';
    this.value = 'GME';
    this.mngr = ['Singgih'];
    this.hp = '';
    this.divisi =  [
      {
        "label" : "Gunung Makmur Satu",
        "value" : "gms",
        "astn" : [
          "Muhammad Nahri"
        ],
        "mdr_pn" : [
          "Sukiman",
          "Indra"
        ],
        "krni_pn" : [
          "Hendra"
        ],
        "mdr_trp" : [
          "Tompu"
        ]
      },
      {
        "label" : "Gunung Makmur Dua",
        "value" : "gmd",
        "astn" : [
          "Jakwan"
        ],
        "mdr_pn" : [
          "Eko",
          "Prio",
          "Ari"
        ],
        "krni_pn" : [
          "Heri Bidun"
        ],
        "mdr_trp" : [
          "Tompu"
        ]
      },
      {
        "label" : "Gunung Makmur Tiga",
        "value" : "gmt",
        "astn" : [
          "Toni"
        ],
        "mdr_pn" : [
          "Ngateman",
          "Taufik"
        ],
        "krni_pn" : [
          "Gusmara"
        ],
        "mdr_trp" : [
          "Tompu"
        ]
      },
    ]
  }
}

export class CompanyClass {
  _id: string;
  tag: string;
  comp_id: string;
  comp_name: string;
  almt: string;
  estate: EstateClass[];

  constructor() {
    this._id = "";
    this.tag = "company";
    this.comp_id = "LSK-01";
    this.comp_name = "PT. LARAS ASTRA KARTIKA";
    this.almt = "Palembang";
    this.estate = new Array<EstateClass>(new EstateClass());
  }
}

/**
 * end company Class
 */

interface Crude {
  save: boolean;
  update: boolean;
  delete: boolean;
}

/**
 * users Class
 */
export class MyUsersClass {
  _id: string | undefined;
  username: string;
  name: string;
  nick_name: string;
  phone: string;
  admin: boolean;
  update: boolean;
  action: Crude;
  options: {
    default_company: string,
    default_estate: string,
    default_divisi: string,

  }

  constructor() {
    this._id = undefined;
    this.username = 'skptr';
    this.name = 'Syamsuar Kurniawan Putra';
    this.nick_name = 'Syamsuar';
    this.phone = '08117193171';
    this.admin = true;
    this.update = true;
    this.action = {save: true, update: true, delete: true};
    this.options = {
      default_company: 'LSK-01',
      default_estate: 'GME',
      default_divisi: 'gmt'
    }
  }
}

/**
 * end users Class
 */


export class PopUpMessageClass {
  saverity: 'success' | 'error' | 'warning' | 'info';
  value: string[];
  show: boolean;
  delay: number;
  constructor() {
    this.saverity = 'success';
    this.value = ['Success brooo', 'Have a nice day'];
    this.delay = 1000;
    this.show = false;
  }

  public SetValue(_saverity: 'success' | 'error' | 'warning' | 'info', _value: string[], _delay: number, _show: boolean) {
    this.saverity = _saverity;
    this.value = _value;
    this.delay = _delay;
    this.show = _show;
    setTimeout(() => {
      this.show = false;
      console.log('close', this.show);
    }, _delay);
  }

}

/**
 * button Class
 */
class textButton {
  text: string;
  disable: boolean;
  themeColor: ButtonThemeColor;

  constructor(_text: string, _disable: boolean = false, _theme?: ButtonThemeColor) {
    this.text = _text;
    this.disable = _disable;
    this.themeColor = _theme === undefined ? 'info' : _theme;
  }
}

export class MyButtonClass {
  save: textButton;
  clear: textButton;
  delete: textButton;
  isUpdateMode: boolean;

  constructor() {
    this.save = new textButton('Save', false, 'tertiary');
    this.clear = new textButton('Clear', false, 'warning');
    this.delete = new textButton('Delete', true, 'error');
    this.isUpdateMode = false;
  }

  public SetAdd() {
    this.save = new textButton('Add Items', false, 'info');
    this.clear = new textButton('Clear', false, 'warning');
    this.delete = new textButton('Delete', true, 'error');
  }

  public SetUpdate() {
    this.save = new textButton('Update', false, 'success');
    this.clear = new textButton('New', false, 'warning');
    this.delete = new textButton('Delete', false, 'error');
    this.isUpdateMode = true;
  }
}

/**
 * end button Class
 */

export class CurrDateClass {
  date: Date;
  year: number;
  month: number;
  monthStr: string;
  day: number;
  dayStr: string;
  dateToStr: string;
  strDate: string;
  strMonthYear: string;
  strYearMonth: string;
  monthYearStr: string;
  monthLongStrYear: string;
  monthShortStrYear: string;
  dayMonthYearStr: string;
  yearMonthStr: string;
  nmHari: string;
  today: {
    date: Date;
    day: number;
    dayStr: string;
    month: number;
    monthStr: string;
    year: number;
    yearStr: string;
  }
  disableDate: Date[];
  isToday: boolean;
  includeTime: boolean = true;

  constructor(_date: Date, includeTime: boolean = true) {
    const dayStr = String(_date.getDate()).padStart(2, '0');
    const month = new Date(_date).getMonth() + 1;
    const year = new Date(_date).getFullYear();
    const month_str = String(_date.getMonth() + 1).padStart(2, '0'); // ensures two digits
    this.includeTime = includeTime;
    if (!includeTime) {
      _date = this.dateToLocalMidnight(_date);
    }
    this.date = _date;
    this.year = year;
    this.month = month;
    this.monthStr = month_str;
    this.dayStr = dayStr;
    this.day = _date.getDate();
    this.dateToStr = _date.toString().replace(/\s*\([^)]*\)$/, '');
    this.strDate = this.FormatDateToString(_date);
    this.strMonthYear =  `${month_str}-${year}`;
    this.monthLongStrYear = _date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric'});
    this.dayMonthYearStr = _date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric'});
    this.monthShortStrYear = _date.toLocaleDateString('us-ES', { month: 'short', year: 'numeric'});
    this.strYearMonth = `${year}-${month_str}`;
    this.monthYearStr = `${month_str}${year}`;
    this.yearMonthStr = `${year}${month_str}`;
    this.nmHari = new Date(_date).toLocaleDateString('id-ID', {weekday: 'long'});
    // this.updateDerivedFields();
    this.disableDate = this.GetDisableDate(new Date());
    this.today = {
      date: new Date(),
      day: new Date().getDate(),
      dayStr: String(new Date().getDate()).padStart(2, '0'),
      month: new Date().getMonth() + 1,
      monthStr: String(new Date().getMonth() + 1).padStart(2, '0'), // ensures two digits
      year: new Date().getFullYear(),
      yearStr: String(new Date().getFullYear()).padStart(2, '0')
    }
    this.isToday = this.checkIsToday(new Date());
  }

  private updateDerivedFields() {
    const _date = this.date;
    const dayStr = String(_date.getDate()).padStart(2, '0');
    const month = new Date(_date).getMonth() + 1;
    const year = new Date(_date).getFullYear();
    const month_str = String(_date.getMonth() + 1).padStart(2, '0'); // ensures two digits

    this.year = year;
    this.month = month;
    this.monthStr = month_str;
    this.dayStr = dayStr;
    this.day = _date.getDate();
    this.dateToStr = _date.toString().replace(/\s*\([^)]*\)$/, '');
    this.strDate = this.FormatDateToString(_date);
    this.strMonthYear =  `${month_str}-${year}`;
    this.strYearMonth = `${year}-${month_str}`;
    this.monthYearStr = `${month_str}${year}`;
    this.yearMonthStr = `${year}${month_str}`;
    this.nmHari = new Date(_date).toLocaleDateString('id-ID', {weekday: 'long'});
    this.isToday = this.checkIsToday(new Date());
  }

  public dateToLocalMidnight(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private checkIsToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  }

  private FormatDateToString(date: Date) {
    const day = String(date.getDate()).padStart(2, '0');
    // getMonth() is zero-based, so we add 1
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    // console.log(day, month, year, `${day}${month}${year}`);
    return `${day}${month}${year}`;
  }

  public nextDate() {
    this.date = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate() + 1);
    this.updateDerivedFields();
  }

  public prevDate() {
    this.date = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate() - 1);
    this.updateDerivedFields();
  }

  public setTime(hours: number, minutes: number = 0, seconds: number = 0, ms: number = 0) {
    this.date.setHours(hours, minutes, seconds, ms);
    this.includeTime = true;
    this.updateDerivedFields();
  }

  private GetDisableDate(date: Date): Date[] {
    let disableDate = [];
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-based, misal Juli = 6
    const today = date.getDate();

    // Cari jumlah hari dalam bulan berjalan
    const lastDay = new Date(year, month + 1, 0).getDate();

    // Array sisa tanggal (mulai besok)
    const disabledDates: Date[] = [];
    for (let d = today + 1; d <= lastDay; d++) {
      disabledDates.push(new Date(year, month, d));
    }
    return disabledDates;
  }

  public PrevCurrDate() {
    let prevDate = new Date(this.date);
  }

  public setMonthYear(_month: number, _year: number): Date {
    const isNow = _month === this.today.month && _year === this.today.year;
    const date = isNow ? new Date() : new Date(_year, _month, 1);
    this.date = date;
    this.updateDerivedFields();
    return date;
  }

  public getDaysInMonth(year: number, month: number): number {
    // month: 1=Januari, 2=Februari, ..., 12=Desember
    return new Date(year, month, 0).getDate();
  }

  public isSameMonthAsCurrent(date: Date): boolean {
    const inputDate = new Date(date);
    const now = new Date();
    return (
      inputDate.getMonth() === now.getMonth() &&
      inputDate.getFullYear() === now.getFullYear()
    );
  }
}

export class MyTabSelectionClass {
  index: number;
  isSelected: boolean;
  title: string;

  constructor() {
    this.index = 0;
    this.isSelected = false;
    this.title = '';
  }
}

export class DatabasesClass {
  _id: string;
  tag: string;
  comp_id: string;
  data_pemanen: string;
  ha_sttmn: string;
  prod_cpo_01: string;
  prod_inti: string;
  prod_phk3: string;
  prod_plsm: string;
  daily_panen: string;
  curah_hujan: string;
  delivery_tbs: string;
  summary_daily_panen: string;
  data_pks: string;
  list_data_pks: string;
  data_phk_3: string;

  constructor() {
    this._id = 'ObjectId(68983117f6474677a8b87fd1)';
    this.tag = 'databases, ha_sttmn : lsk-ha-statement';
    this.comp_id = 'LSK-01';
    this.data_pemanen = 'lsk-data-pemanen';
    this.ha_sttmn = 'lsk-ha-statement';
    this.prod_cpo_01 = 'lsk-prod-cpo-0';
    this.prod_inti = 'lsk-prod-inti';
    this.prod_phk3 = 'lsk-prod-phk-3';
    this.prod_plsm = 'lsk-prod-plasma';
    this.daily_panen = 'lsk-daily-panen';
    this.curah_hujan = 'lsk-curah-hujan';
    this.delivery_tbs = 'lsk-delivery-tbs';
    this.summary_daily_panen = 'lsk-daily-panen-summary';
    this.data_pks = "lsk-data-pks";
    this.list_data_pks = "lsk-data-pks_view";
    this.data_phk_3 = "lsk-data-phk-3"
  }
}

class ValueChartClass {
  year: number;
  data: number[];

  constructor() {
    this.year = new Date().getFullYear();
    this.data = new Array<number>(12).fill(0);
  }
}

export class DataChartClass {
  _id: string;
  color: string[];
  labelX: string[];
  items: ValueChartClass[];
  constructor() {
    this._id = 'chart-view)';
    this.color = ['#D35400', '#2980B9', '#8E44AD',
                  '#F1C40F', '#FF6347', '#696969',
                  '#FF1493', '#1ABC9C', '#689F38',
                  '#EF6C00', '#26A69A', '#4FC3F7'];
    this.labelX = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.items = new Array<ValueChartClass>(new ValueChartClass());
  }
}

export class YearSelectedClass {
  _id: any; //year
  isSelected: boolean;
  isToggleable: boolean;
  constructor() {
    this._id = new Date().getFullYear();
    this.isSelected = false;
    this.isToggleable = false;
  }
}

export class ValueSelectedClass {
  _id?: any;
  value: any;
  label: string;
  name?: string;

  constructor(_id?: any, value?: any, label?: string) {
    this._id = _id ?? 0;
    this.value = value ?? "";
    this.label = label ?? '';
    this.name = label ?? '';
  }
}

export class TableViewDetailClass {
  header: string;
  width: number;
  field: string;
  footer_field: string;
  widthCol: number;
  textAlign: string;
  disable: boolean;
  toolTip: string;
  filterable: boolean;
  type: string;
  edit?: boolean;
  constructor() {
    this.header = '';
    this.width = 0;
    this.field = '';
    this.footer_field = '';
    this.widthCol = 0;
    this.textAlign = 'text-left';
    this.disable = false;
    this.toolTip = '';
    this.filterable = false;
    this.type = 'text';
    this.edit = false;
  }
}

/**
 * options tag produc Class
 */
export class ValueTextClass {
  text: string;
  value: any
  constructor() {
    this.text = "";
    this.value = null
  }
}

export class OptionsProductClass {
  _id: string;
  tag: string;
  ppn: number;
  proList: ValueTextClass[];
  inExList: ValueTextClass[];
  mutu: string[];
  constructor() {
    this._id        = "";
    this.tag        = "product";
    this.ppn        = 11;
    this.proList    = [];
    this.inExList = []
    this.mutu = []
  }
}

// export function CreateTableView(): TableViewDetailClass[] {
//   return [
//     {header: "No Faktur",width: 80,field: "no_fktr",footer_field: 'TOTAL',textAlign: "text-center",widthCol: 120,enable: true,toolTip: "Nama Marketing",filterable: true, type: 'string'},
//      {header: "A/O",width: 180,field: "nm_mar",footer_field: '',textAlign: "text-left",widthCol: 120,enable: true,toolTip: "Nama Marketing",filterable: true, type: 'string'},
//     {header: "Nama Customer",width: 220,field: "nm_lkp",footer_field: '',textAlign: "text-left",widthCol: 120,enable: true,toolTip: "Nama Customer",filterable: true, type: 'string'},
//     {header: "Nama Barang",width: 220,field: "nama_produk",footer_field: '',textAlign: "text-left",widthCol: 120,enable: true,toolTip: "Nama Barang",filterable: true, type: 'string'},
//     {header: "Tgl Pengambilan",width: 120,field: "strt_snd",footer_field: '',textAlign: "text-center",widthCol: 120,enable: true,toolTip: "Tgl Pengambilan",filterable: true, type: 'date'},
//     {header: "Admin",width: 70,field: "bya_adm",footer_field: "tot_adm",textAlign: "text-right",widthCol: 120,enable: true,toolTip: "Biaya Admin",filterable: false, type: 'number'},
//     {header: "DP",width: 70,field: "dp",footer_field: "tot_dp",textAlign: "text-right",widthCol: 120,enable: true,toolTip: "DP",filterable: false, type: 'number'},
//     {header: "Harga Jual",width: 120,field: "harga_jual",footer_field: "tot_jul",textAlign: "text-right",widthCol: 120,enable: true,toolTip: "Harga Jual",filterable: false, type: 'number'},
//     {header: "Tenor",width: 70,field: "lm_agsrn",footer_field: "",textAlign: "text-center",widthCol: 120,enable: true,toolTip: "Lama Angsuran",filterable: false, type: 'string'},
//   ]
// }

