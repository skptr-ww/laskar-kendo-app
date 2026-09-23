import {Component, EventEmitter, Input, Output} from '@angular/core';
import {KENDO_DIALOGS} from '@progress/kendo-angular-dialog';
import {KENDO_BUTTONS} from '@progress/kendo-angular-buttons';
import {warningTriangleIcon} from '@progress/kendo-svg-icons';
import {SVGIconComponent} from '@progress/kendo-angular-icons';


@Component({
  selector: 'app-dialog-modal-app',
  imports: [
    KENDO_DIALOGS,
    KENDO_BUTTONS,
    SVGIconComponent,
  ],
  template: `
    @switch (dialog.type) {
      @case ('delete') {
        @if (showDialog) {
          <kendo-dialog>
            <kendo-dialog-titlebar>
              <div class="flex">
                <div>
                  <svg class="w-6 h-6 text-gray-800 dark:text-orange-500" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/>
                  </svg>
                </div>
                <div class="text-green-500 text-lg">&nbsp;&nbsp;Delete</div>
              </div>
            </kendo-dialog-titlebar>
            <div class="action-layout-config">
              @for (msg of dialog.message; track $index; let i = $index) {
                <div [style]="styleMesg[i]" class="fmontserrat-300">{{ msg }}</div>
              }
            </div>
            <kendo-dialog-actions>
              <button kendoButton (click)="OnDialogActions('cancel')">Cancel</button>
              <button kendoButton (click)="OnDialogActions('submit')" themeColor="primary">
                Delete
              </button>
            </kendo-dialog-actions>
          </kendo-dialog>
        }
      }
      @case ('warning') {
        @if (showDialog) {
          <kendo-dialog>
            <kendo-dialog-titlebar>
              <div class="flex">
                <div>
                  <kendo-svg-icon [icon]="warningTriangleIcon"></kendo-svg-icon>
                  <!--                  <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">-->
                  <!--                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/>-->
                  <!--                  </svg>-->
                </div>
                <div class="text-green-500 text-lg">&nbsp;&nbsp;Warning</div>
              </div>
            </kendo-dialog-titlebar>
            <div class="action-layout-config">
              @for (msg of dialog.message; track $index; let i = $index) {
                <div [style]="styleMesg[i]" class="fmontserrat-300">{{ msg }}</div>
              }
            </div>
            <kendo-dialog-actions>
              <div class="p-5"></div>
              <button kendoButton (click)="OnDialogActions('cancel')" themeColor="primary">Cancel</button>
            </kendo-dialog-actions>
          </kendo-dialog>
        }
      }

    }
  `,
  styles: `
    .action-header {
      text-align: center;
    }

    .action-layout-config {
      text-align: center;
      padding: 10px;
    }`,
  standalone: true
})

export class DialogModalApp {
  @Input() dialog: DialogTypeClass = new DialogTypeClass('delete', ['Are you sure you want to delete this item?'], false);
  @Input() showDialog: boolean = false;
  @Output() actionDialog: EventEmitter<any> = new EventEmitter();
  styleMesg: any[] = [
    { 'font-size': '18px', 'color': '#FF5722'},
    {'font-size': '14px', 'color': '#4CAF50'},
  ]

  public OnDialogActions(event: 'cancel' | 'submit') {
    this.actionDialog.emit(event);
  }

  protected readonly warningTriangleIcon = warningTriangleIcon;
}

export class DialogTypeClass {
  type: any;
  message: string[];
  show: boolean
  constructor(_type: 'delete' | 'warning' | 'info' , _message: string[], _show: boolean) {
    this.type = _type;
    this.message = _message;
    this.show = _show;
  }
}
