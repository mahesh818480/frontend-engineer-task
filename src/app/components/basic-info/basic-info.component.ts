import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RegistrationService } from '../../services/registration.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
// MatError is provided by MatFormFieldModule; there is no separate MatErrorModule

@Component({
  selector: 'app-basic-info',
  standalone: true,
  imports: [MatFormFieldModule, MatButtonModule, MatInputModule, CommonModule, ReactiveFormsModule, MatIcon],
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss']
})
export class BasicInfoComponent {
  basicInfoForm: FormGroup;
  @Output() nextStep = new EventEmitter<void>();

  constructor(private fb: FormBuilder, private registrationService: RegistrationService) {
    this.basicInfoForm = this.fb.group({
      fullName: ['', Validators.required],
      userName: ['', Validators.required],
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]
      ]
    });
  }
  ngOnInit() {
    this.basicInfoForm.patchValue(this.registrationService.getBasicInfo());
  }

  next() {
    if (this.basicInfoForm.valid) {
      this.registrationService.saveBasicInfo(this.basicInfoForm.value);
      this.nextStep.emit();
      console.log(this.basicInfoForm.value);
    } else {
      this.basicInfoForm.markAllAsTouched();
    }
  }
  numbersOnly(event: KeyboardEvent): boolean {

    const charCode = event.which ? event.which : event.keyCode;

    // Allow only numbers (0-9)
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }

    return true;
  }
}
