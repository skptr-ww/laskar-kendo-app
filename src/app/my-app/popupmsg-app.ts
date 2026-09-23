import {Component, Input} from '@angular/core';
import {PopUpMessageClass} from '../my-app.class';

@Component({
  selector: 'app-popupmsg-app',
  imports: [],
  template: `
    @if (message.show) {
      @switch (message.saverity) {
        @case ('success') {
          <div
            class="animate-slide-down fixed top-3 right-4 z-200 w-full sm:max-w-3/12 lg:max-w-4/12 rounded-md bg-green-800/30 p-5 !k-border-left-8 border-green-700">
            <div class="flex">
              <div class="shrink-0">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="false"
                     class="size-15 text-green-700">
                  <path
                    d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clip-rule="evenodd" fill-rule="evenodd"/>
                </svg>
              </div>
              <div class="ml-3">
                @for (msg of message.value; track $index; let i = $index) {
                  <div [class]="classMsg[i]">{{ msg }}</div>
                }
                <!--          <p class="text-sm font-medium text-green-800">Successfully uploaded</p>-->
              </div>
              <div class="ml-auto pl-3">
                <div class="-mx-1.5 -my-1.5">
                  <button type="button"
                          class="inline-flex rounded-md bg-green-100 p-1.5 text-bl-500 hover:bg-green-100 focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 focus-visible:ring-offset-green-50 focus-visible:outline-hidden">
                    <span class="sr-only">Dismiss</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                         class="size-5 text-green-700">
                      <path
                        d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
        @case ('error') {
          <div
            class="animate-slide-down fixed top-3 right-4 z-200 w-full max-w-3/12 lg:max-w-4/12 rounded-md bg-red-800/30 p-5 !k-border-left-8 border-red-700">
            <div class="flex">
              <div class="shrink-0">
                <svg viewBox="0 0 25 25" fill="currentColor" data-slot="icon" aria-hidden="false"
                     class="size-10 text-red-500 opacity-60">
                  <path fill-rule="evenodd"
                        d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm7.707-3.707a1 1 0 0 0-1.414 1.414L10.586 12l-2.293 2.293a1 1 0 1 0 1.414 1.414L12 13.414l2.293 2.293a1 1 0 0 0 1.414-1.414L13.414 12l2.293-2.293a1 1 0 0 0-1.414-1.414L12 10.586 9.707 8.293Z"
                        clip-rule="evenodd"/>
                </svg>

              </div>
              <div class="ml-3">
                <!--              let a = ['fquicksand-600 text-lg w-full text-red-800', 'fquicksand-400 text-sm w-full text-red-700', 'fquicksand-400 text-sm w-full text-red-700']-->
                @for (msg of message.value; track $index; let i = $index) {
                  <div [class]="classMsg[i]">{{ msg }}</div>
                }
                <!--          <p class="text-sm font-medium text-green-800">Successfully uploaded</p>-->
              </div>
              <div class="ml-auto pl-3">
                <div class="-mx-1.5 -my-1.5">
                  <button type="button"
                          class="inline-flex rounded-md bg-red-100 p-1.5 text-bl-500 hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 focus-visible:ring-offset-red-50 focus-visible:outline-hidden">
                    <span class="sr-only">Dismiss</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                         class="size-5 text-red-700">
                      <path
                        d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
        @case ('warning') {
          <div
            class="animate-slide-down fixed top-3 right-4 w-full z-200 max-w-3/12 lg:max-w-4/12 rounded-md bg-yellow-800/30 p-5 !k-border-left-8 border-yellow-700">
            <div class="flex">
              <div class="shrink-0">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                     class="size-15 text-yellow-400">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 5.365V3m0 2.365a5.338 5.338 0 0 1 5.133 5.368v1.8c0 2.386 1.867 2.982 1.867 4.175 0 .593 0 1.193-.538 1.193H5.538c-.538 0-.538-.6-.538-1.193 0-1.193 1.867-1.789 1.867-4.175v-1.8A5.338 5.338 0 0 1 12 5.365Zm-8.134 5.368a8.458 8.458 0 0 1 2.252-5.714m14.016 5.714a8.458 8.458 0 0 0-2.252-5.714M8.54 17.901a3.48 3.48 0 0 0 6.92 0H8.54Z"/>
                </svg>
              </div>
              <div class="ml-3">
                @for (msg of message.value; track $index; let i = $index) {
                  <div [class]="classMsg[i]">{{ msg }}</div>
                }
              </div>
              <div class="ml-auto pl-3">
                <div class="-mx-1.5 -my-1.5">
                  <button type="button"
                          class="inline-flex rounded-md bg-yellow-100 p-1.5 text-bl-500 hover:bg-yellow-100 focus-visible:ring-2 focus-visible:ring-yellow-600 focus-visible:ring-offset-2 focus-visible:ring-offset-yellow-50 focus-visible:outline-hidden">
                    <span class="sr-only">Dismiss</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                         class="size-5 text-green-700">
                      <path
                        d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
        @case ('info') {
          <div
            class="animate-slide-down fixed top-3 right-4 w-full z-200 max-w-3/12 lg:max-w-4/12 rounded-md bg-blue-800/30 p-5 !k-border-left-8 border-blue-700">
            <div class="flex">
              <div class="shrink-0">
                <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                     class="size-15 text-blue-700">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 5.365V3m0 2.365a5.338 5.338 0 0 1 5.133 5.368v1.8c0 2.386 1.867 2.982 1.867 4.175 0 .593 0 1.193-.538 1.193H5.538c-.538 0-.538-.6-.538-1.193 0-1.193 1.867-1.789 1.867-4.175v-1.8A5.338 5.338 0 0 1 12 5.365Zm-8.134 5.368a8.458 8.458 0 0 1 2.252-5.714m14.016 5.714a8.458 8.458 0 0 0-2.252-5.714M8.54 17.901a3.48 3.48 0 0 0 6.92 0H8.54Z"/>
                </svg>
              </div>
              <div class="ml-3">
                @for (msg of message.value; track $index; let i = $index) {
                  <div [class]="classMsg[i]">{{ msg }}</div>
                }
              </div>
              <div class="ml-auto pl-3">
                <div class="-mx-1.5 -my-1.5 ">
                  <button type="button"
                          class="inline-flex rounded-md bg-blue-100 p-1.5 text-bl-500 hover:bg-blue-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-blue:ring-offset-yellow-50 focus-visible:outline-hidden">
                    <span class="sr-only">Dismiss</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true"
                         class="size-5 text-green-700">
                      <path
                        d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        }
      }
    }

  `,
  styles: `
    .success-transparent-bg {
      /* Green with 50% opacity */
      background-color: rgba(134, 239, 172, 20%);
      padding: 1rem;
      border-radius: 0.25rem;
    }

    .error-transparent-bg {
      /* Red with 50% opacity */
      background-color: rgba(255, 165, 165, 30%);
      padding: 1rem;
      border-radius: 0.25rem;
    }
  `,
  standalone: true
})

export class PopupmsgApp {
  @Input() message: PopUpMessageClass = new PopUpMessageClass();

  constructor() {
    // console.log('PopupmsgApp constructor', this.message);
  }

  get classMsg(): string[] {
    switch (this.message.saverity) {
      case 'success':
        return ['fquicksand-600 text-lg w-full text-green-600 sh-text', 'fquicksand-400 w-full text-green-500', 'fquicksand-400 text-sm w-full text-green-400'];
      case 'error':
        return ['fquicksand-600 text-lg w-full text-red-600 sh-text', 'fquicksand-400 w-full text-red-500', 'fquicksand-400 text-sm w-full text-red-400'];
      case 'warning':
        return ['fquicksand-600 text-lg w-full text-yellow-600 sh-text', 'fquicksand-400  w-full text-yellow-500', 'fquicksand-400 text-sm w-full text-yellow-600'];
      case 'info':
        return ['fquicksand-600 text-lg w-full text-blue-600 sh-text', 'fquicksand-400 text-sm w-full text-blue-500', 'fquicksand-400 text-sm w-full text-blue-600'];
      default:
        return ['fquicksand-600 text-lg w-full text-green-600 sh-text', 'fquicksand-400 text-sm w-full text-green-500', 'fquicksand-400 text-sm w-full text-white'];
    }
  }
}
