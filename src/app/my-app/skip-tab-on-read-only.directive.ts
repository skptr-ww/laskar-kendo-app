
import { Directive, ElementRef, Renderer2, AfterViewInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appSkipTabOnReadonly]'
})
export class SkipTabOnReadonlyDirective implements AfterViewInit, OnDestroy {
  private observer: MutationObserver | null = null;
  private isUpdating = false; // ✅ Flag untuk prevent infinite loop

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.updateTabIndex();

    // ✅ Observer hanya untuk perubahan readonly/disabled, bukan tabindex
    this.observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        // Jika perubahan adalah pada tabindex, skip (untuk prevent loop)
        if (mutation.type === 'attributes' && mutation.attributeName === 'tabindex') {
          continue;
        }
        // Jika perubahan readonly/disabled, update tabindex
        if (mutation.type === 'attributes' &&
          (mutation.attributeName === 'readonly' || mutation.attributeName === 'disabled')) {
          this.updateTabIndex();
          break;
        }
      }
    });

    this.observer.observe(this.el.nativeElement, {
      attributes: true,
      attributeFilter: ['readonly', 'disabled'], // ✅ Hanya observe readonly & disabled
      subtree: true
    });
  }

  private updateTabIndex(): void {
    if (this.isUpdating) return; // ✅ Prevent recursive calls

    this.isUpdating = true;
    try {
      const host = this.el.nativeElement;
      const inputs = host.querySelectorAll('input'); // ✅ Query semua inputs

      if (inputs.length === 0) {
        return;
      }

      inputs.forEach((input: HTMLInputElement) => {
        const isReadonly = input.hasAttribute('readonly') || input.readOnly;
        const isDisabled = input.hasAttribute('disabled') || input.disabled;

        if (isReadonly || isDisabled) {
          this.renderer.setAttribute(input, 'tabindex', '-1');
        } else {
          this.renderer.removeAttribute(input, 'tabindex');
        }
      });
    } finally {
      this.isUpdating = false; // ✅ Reset flag
    }
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}
