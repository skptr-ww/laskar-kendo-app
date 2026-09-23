import {Component, EventEmitter, Input, Output} from '@angular/core';
import {MyAppService} from '../my-app.service';
import {CurrDateClass} from '../my-app.class';
import {printIcon, xIcon} from '@progress/kendo-svg-icons';
import {KENDO_BUTTON} from '@progress/kendo-angular-buttons';
import {KENDO_DATEPICKER} from '@progress/kendo-angular-dateinputs';
import {FormsModule} from '@angular/forms';
import {SummaryTbsByMonthYearClass, SummaryTbsByYearClass} from '../dashboard-app/my-dashboard.class';
import {KENDO_GRID} from '@progress/kendo-angular-grid';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-monthly-tbs-by-year-print',
  imports: [
    KENDO_BUTTON,
    KENDO_DATEPICKER,
    FormsModule,
    KENDO_GRID,
    DecimalPipe
  ],
  template: `
    <div class="main-container mx-auto">
      <div class="grid grid-cols-3">
        <div class="text-left p-1">
          <button kendoButton [svgIcon]="icons.print" themeColor="success" (click)="onPrint()">
            Print
          </button>
        </div>
        <div class="p-1 text-center">
          <!--          <kendo-datepicker-->
          <!--            [(ngModel)]="currDate.date"-->
          <!--            [bottomView]="'year'"-->
          <!--            format="MMM yyyy" [style]="{width: '140px'}"-->
          <!--            [max]="maxDate"-->
          <!--            class="sh-icon">-->
          <!--          </kendo-datepicker>-->
        </div>
        <div class="text-right p-1">
          <button kendoButton [svgIcon]="icons.close" themeColor="error" (click)="OnCloseButton()">
            Close
          </button>
        </div>
      </div>
      <section id="area-print">
        <section id="header">
          <div class="fmontserrat-400 text-2xl p-2 text-center">MONTHLY TBS&nbsp;{{ currDate.year }}</div>
        </section>
        <section id="content-grid">
          <div class="mt-4">
            <kendo-grid
              [data]="data"
              [selectable]=" {mode: 'single'}"


              kendoGridSelectBy class="shadow-xl">
              <kendo-grid-column [headerClass]="'text-center'" [width]="50"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">

                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header font-bold"
                       [style]="{width: '100%'}">Month
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div class="text-center font-grid-value  sh-text text-yellow-500">{{ dataItem.month_str }}</div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text fmontserrat-400 text-right text-white font-grid-header">
                    TOTAL
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">Div
                    I
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class="text-center font-grid-value  sh-text text-right">{{ dataItem.items.gms.tot_brt_nto2  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.total_gms | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">Div
                    II
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class=" font-grid-value  sh-text text-right">{{ dataItem.items.gmd.tot_brt_nto2 | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.total_gmd | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                       [style]="{width: '100%'}">Div
                    III
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class=" font-grid-value  sh-text text-right">{{ dataItem.items.gmt.tot_brt_nto2  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.total_gmt | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="60"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                       [style]="{width: '100%'}">
                    Total Div
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class=" font-grid-value  sh-text text-right text-green-400">{{ dataItem.total_brt_nto2 | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.total_div | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>
              <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontserrat-400 text-center text-white font-grid-header"
                       [style]="{width: '100%'}">
                    Pihak III
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class="font-grid-value  sh-text text-right">{{ dataItem.items.phk3.tot_brt_nto2  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.total_phk3 | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>

              <kendo-grid-column [headerClass]="'text-center'" [width]="70"
                                 [headerStyle]="{'background-color': '#2196F3', 'color': '#fff'}"
                                 [footerStyle]="{'background-color': '#1565C0', 'color': '#fff', 'border-right': 'none', 'overflow': 'visible'}">
                <ng-template kendoGridHeaderTemplate>
                  <div class="sh-text fmontser text-center text-white font-grid-header" [style]="{width: '100%'}">
                    Grand
                    Total
                  </div>
                </ng-template>
                <ng-template kendoGridCellTemplate let-dataItem let-rowIndex="rowIndex">
                  <div
                    class="font-grid-value  sh-text text-right text-orange-400">{{ dataItem.items.phk3.tot_brt_nto2 + dataItem.total_brt_nto2  | number: '1.0-0' }}
                  </div>
                </ng-template>
                <ng-template kendoGridFooterTemplate>
                  <div class="sh-text font-grid-footer text-right text-white">
                    {{ totalSummary.grand_total | number: '0.0-0' }}
                  </div>
                </ng-template>
              </kendo-grid-column>

            </kendo-grid>
          </div>
        </section>

      </section>
    </div>

  `,
  styles: `

    .main-container {
      margin-top: 10%;
      width: 80%;
      height: 80%;
      background-color: #f5f5f5;
      border-radius: 5px;
      border: 1px solid #9E9E9E;
      color: black;
    }
  `,
})
export class MonthlyTbsByYearPrint {
  @Input() currDate: CurrDateClass = new CurrDateClass(new Date);
  @Input() data: SummaryTbsByMonthYearClass[] = [];
  @Input() totalSummary: SummaryTbsByYearClass = new SummaryTbsByYearClass();
  @Output() onClose = new EventEmitter<void>();
  icons = {
    print: printIcon, close: xIcon
  }

  get maxDate(): Date {
    const date = this.currDate.date;

    return new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,    // hari terakhir bulan
      23,   // jam 23
      0,    // menit 0
      0,    // detik 0
      0     // millisec 0
    );
  }

  constructor(public myAppService: MyAppService) {

  }

  private refreshData() {


  }

  private RefreshSummaryByMonthYear() {
    //console.log(" Haloooooooooooooooooooooooooooooo")
    /**
     * Refresh Summary Divisi & Pihak Ke Tiga by Month Year
     */
    // this.isLoadingGrid1 = true;
    const param = {
        collection: 'year-panen-view',
        year: this.currDate.year,
        user: this.myAppService.myUsers.nick_name
      }
    //console.log(" param", param)

  }

  OnCloseButton() {
    this.onClose.emit();
  }

  onPrint() {
    const section = document.getElementById('area-print');
    if (!section) {
      console.error('Print section #area-print not found');
      return;
    }

    const printContents = section.innerHTML;
    if (!printContents || printContents.trim().length === 0) {
      console.warn('Print: #area-print is empty.');
    }

    // Collect styles from current document (stylesheets + inline styles)
    const styles: string[] = [];
    const nodes = document.querySelectorAll('link[rel="stylesheet"], style');
    nodes.forEach((node) => {
      if (node instanceof HTMLLinkElement) {
        // Use absolute href to work inside iframe/new document
        styles.push(`<link rel="stylesheet" href="${node.href}">`);
      } else {
        styles.push((node as HTMLElement).outerHTML);
      }
    });

    // Build the printable HTML; add a base href so any relative URLs resolve correctly
    const baseHref = (document.baseURI || window.location.origin + '/');
    const htmlHead = `
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <base href="${baseHref}">
      <title>Monthly TBS ${this.currDate?.year ?? ''}</title>
      ${styles.join('\n')}
      <style>
        /* Ensure the print area is centered if outer container styles are missing */
        #area-print { margin: 0 auto; }
        /* Force legible colors on paper */
        @media print {
          html, body { background: #fff !important; color: #000 !important; }
        }
      </style>
    `;

    const htmlBody = `
      <section id="area-print">${printContents}</section>
    `;

    // IFRAME-FIRST: avoid popup/new tab; works even with strict popup blockers
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc) {
      console.error('Unable to access iframe document for printing.');
      document.body.removeChild(iframe);
      return;
    }

    const writeDoc = () => {
      doc.open();
      doc.write(`<!doctype html><html><head>${htmlHead}</head><body>${htmlBody}</body></html>`);
      doc.close();
    };

    const cleanup = () => {
      setTimeout(() => {
        try { document.body.removeChild(iframe); } catch (_) {}
      }, 1500);
    };

    const doPrint = async () => {
      try {
        const idoc: any = iframe.contentDocument;
        if (idoc && idoc.fonts && typeof idoc.fonts.ready?.then === 'function') {
          try { await idoc.fonts.ready; } catch (_) {}
        }
        // Give a brief time for CSS to apply
        setTimeout(() => {
          try { iframe.contentWindow?.focus(); } catch (_) {}
          try { iframe.contentWindow?.print(); } catch (e) { console.error('Print error:', e); }
          cleanup();
        }, 50);
      } catch (e) {
        console.error('Error preparing print:', e);
        cleanup();
      }
    };

    // If iframe document is already there, write and then wait for ready
    writeDoc();

    // If the document is already complete, print; else wait for load
    const idoc = iframe.contentWindow?.document;
    if (idoc?.readyState === 'complete') {
      doPrint();
    } else {
      iframe.addEventListener('load', () => doPrint(), { once: true });
      // Safety in case load event is missed
      setTimeout(() => doPrint(), 800);
    }
  }

}
