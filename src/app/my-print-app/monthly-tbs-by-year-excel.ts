import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CurrDateClass} from '../my-app.class';
import {SummaryTbsByMonthYearClass, SummaryTbsByYearClass} from '../dashboard-app/my-dashboard.class';
import {fileExcelIcon, printIcon} from '@progress/kendo-svg-icons';
import {KENDO_DIALOGS} from '@progress/kendo-angular-dialog';
import {KENDO_BUTTON} from '@progress/kendo-angular-buttons';
import {KENDO_TEXTBOX} from '@progress/kendo-angular-inputs';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-monthly-tbs-by-year-excel',
  imports: [
    KENDO_DIALOGS,
    KENDO_BUTTON,
    KENDO_TEXTBOX,
    FormsModule
  ],
  template: `
    @if (showModalOverlay) {
      <kendo-dialog
        title="Confirm File Name"
        (close)="CloseModalOverlay()"
        [minWidth]="250"
        [width]="450"
      >
        <div style="margin: 30px; text-align: center;">
          <div class="text-orange-500 text-2xl fmontserrat-400">Input File Name to Print</div>
          <div class="">
            <kendo-textbox [(ngModel)]="fileName"></kendo-textbox>
          </div>
        </div>
        <kendo-dialog-actions>
          <button kendoButton (click)="ButtonAction('cancel')">Cancel</button>
          <button kendoButton (click)="ButtonAction('print')" themeColor="primary">
            Print
          </button>
        </kendo-dialog-actions>
      </kendo-dialog>
      <section id=""></section>
    }
  `,
  styles: ``,
})
export class MonthlyTbsByYearExcel {
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date);
  @Input() data: SummaryTbsByMonthYearClass[] = [];
  @Input() totalSummary: SummaryTbsByYearClass = new SummaryTbsByYearClass();
  @Output() onClose = new EventEmitter<any>();
  fileName: any = null;

  constructor() {
    this.showModalOverlay = true;
  }

  ButtonAction(options: 'print' | 'cancel') {
    switch (options) {
      case 'print':
        // Handle print action
        break;
      case 'cancel':
        // Handle cancel action
        this.CloseModalOverlay();
        break;
    }
  }

  /**
   * Buka Modal Overlay
   */
  OpenModalOverlay(): void {
    this.showModalOverlay = true;
  }

  /**
   * Tutup Modal Overlay
   */
  CloseModalOverlay(): void {
    this.showModalOverlay = false;
    this.onClose.emit('close');
  }

  showModalOverlay: boolean = false;

}
