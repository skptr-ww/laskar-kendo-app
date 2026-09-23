import {CompanySelectedClass} from '../app/my-app.class';

export const SHORT_MONTH_STR: string[] = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const FULL_MONTH_STR: string[] = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const INDEX_MONTH_STR: MonthIndex[] = [
  {index: 0, month: 1, month_str: 'January'},
  {index: 1, month: 2, month_str: 'February'},
  {index: 2, month: 3, month_str: 'March'},
  {index: 3, month: 4, month_str: 'April'},
  {index: 4, month: 5, month_str: 'May'},
  {index: 5, month: 6, month_str: 'June'},
  {index: 6, month: 7, month_str: 'July'},
  {index: 7, month: 8, month_str: 'August'},
  {index: 8, month: 9, month_str: 'September'},
  {index: 9, month: 10, month_str: 'October'},
  {index: 10, month: 11, month_str: 'November'},
  {index: 11, month: 12, month_str: 'December'}
]
export const color: string[] = [
  '#D35400', '#2980B9', '#8E44AD',
  '#F1C40F', '#FF6347', '#696969',
  '#FF1493', '#1ABC9C', '#689F38',
  '#EF6C00', '#26A69A', '#4FC3F7'];

export const color1: string[] = [
  '#2196F3', '#FFEB3B', '#8BC34A',
  '#FF5722', '#607D8B', '#E91E63',
  '#673AB7', '#00BCD4', '#CDDC39',
  '#FF5722', '#3F51B5', '#9E9E9E'
]

export const COMPANY_SELECTED: CompanySelectedClass = new CompanySelectedClass();

export const BANK_SELECTED: any =[
  {
    bank_id: 'BMRI',
    bank_name: 'BANK CENTRAL ASIA'
  },
  {
    bank_id: 'BRIS',
    bank_name: 'BANK SYARIAN INDONESIA'
  },
  {
    bank_id: 'BBCA',
    bank_name: 'BANK Central Asia (BCA)'
  },
]

interface MonthIndex {
  index: number;
  month: number;
  month_str: string;
}

