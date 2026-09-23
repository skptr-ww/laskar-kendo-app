import { Directive, HostListener, Self } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appUppercase]',
  // Note: standalone: false is the default, so you can omit it.
})
export class UppercaseDirective {
  constructor(
    // We only need NgControl to interact with the form control.
    @Self() private readonly ngControl: NgControl,
  ) {}

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    // The 'target' of the input event is the actual <input> element.
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const caretStart = input.selectionStart;
    const caretEnd = input.selectionEnd;

    // A simple guard to ensure we don't act on null/undefined values.
    if (!value) {
      return;
    }

    const upperValue = value.toUpperCase();

    // We only update the control if the value has actually changed.
    // This prevents an infinite loop of 'input' events.
    if (value !== upperValue) {
      // Update the form control's value in the model.
      this.ngControl.control?.setValue(upperValue);
      // After the value is updated, we restore the user's cursor position.
      input.setSelectionRange(caretStart, caretEnd);
    }
  }
}
