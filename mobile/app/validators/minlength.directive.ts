import { Directive } from '@angular/core';
import { NG_VALIDATORS, Validator, AbstractControl, ValidationErrors } from '@angular/forms';

@Directive({
  selector: '[appMinimo3]',
  providers: [{ provide: NG_VALIDATORS, useExisting: Minimo3Directive, multi: true }]
})
export class Minimo3Directive implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const val = (control?.value || '').toString();
    return val.trim().length < 3 ? { minimo3: true } : null;
  }
}
