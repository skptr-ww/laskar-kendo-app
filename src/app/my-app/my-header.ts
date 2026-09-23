import {Component, OnInit, Input} from '@angular/core';
import {NgClass} from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-my-header',
  imports: [
    NgClass
  ],
  template: `
    @if (showIcon) {
      <button type="button" (click)="ClickButton()"
              class="sh-icon fixed top-4 left-4 z-50 text-gray-500 bg-gray-200 hover:bg-gray-100 focus:ring-4 focus:outline-none
            focus:ring-gray-200 rounded-lg text-sm p-2.5 inline-flex items-center dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 hover cursor-pointer">
        <!--      <span class="sr-only">Open main menu</span>-->
        <svg [ngClass]="iconStyle">
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"/>
        </svg>
      </button>
    }
    <div [ngClass]="style">
      <div [class]="headerStyle">
        {{ header }}
      </div>
    </div>
  `,
  styles: ``,
  standalone: true
})
export class MyHeader implements OnInit {
  @Input() header: any = 'Home App';
  @Input() optionstyle: 'default' | 'primary' | 'secondary' | 'green' | 'orange' | 'purple' | 'cyan' = 'primary';
  @Input() showIcon: boolean = true;
  @Input() routing: string[] = ['/home'];
  public style: string = 'text-orange-400';
  public headerStyle: string = 'font-header text-green-500'
  public iconStyle: string = 'w-6 h-6 text-green-500 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'

  constructor(
    private router: Router
  ) {
  }

  ngOnInit(): void {
    switch (this.optionstyle) {
      case 'default':
        this.style = 'fixed top-0 left-0 w-full dark:bg-gray-500/40 bg-gray-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-orange-500'
        this.iconStyle = 'w-6 h-6 text-orange-500 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;
      case 'primary':
        this.style = 'fixed top-0 left-0 w-full dark:bg-blue-600/40 bg-blue-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-blue-300'
        this.iconStyle = 'w-6 h-6 text-blue-300 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;
      case 'purple':
        this.style = 'fixed top-0 left-0 w-full dark:bg-purple-600/40 bg-purple-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-purple-300'
        this.iconStyle = 'w-6 h-6 text-purple-300 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;
      case 'green':
        this.style = 'fixed top-0 left-0 w-full dark:bg-green-600/40 bg-green-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-green-300'
        this.iconStyle = 'w-6 h-6 text-green-300 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;
      case 'orange':
        this.style = 'fixed top-0 left-0 w-full dark:bg-orange-600/40 bg-orange-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-orange-300'
        this.iconStyle = 'w-6 h-6 text-orange-300 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;
      case 'cyan':
        this.style = 'fixed top-0 left-0 w-full dark:bg-cyan-600/40 bg-cyan-800/40 backdrop-blur-xs z-10 shadow-lg';
        this.headerStyle = 'font-header text-cyan-300'
        this.iconStyle = 'w-6 h-6 text-cyan-300 aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24'
        break;

    }
  }

  ClickButton() {
    if (this.header !== 'Home App') {
      this.router.navigate(this.routing);
    }
  }
}
