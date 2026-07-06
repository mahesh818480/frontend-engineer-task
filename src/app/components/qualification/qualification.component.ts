import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { RegistrationService } from '../../services/registration.service';
import { MatIcon } from "@angular/material/icon";
@Component({
  selector: 'app-qualification',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule, MatIcon],
  templateUrl: './qualification.component.html',
  styleUrl: './qualification.component.scss'
})
export class QualificationComponent {
  @Output() nextStep = new EventEmitter<void>();
  @Output() previousStep = new EventEmitter<void>();
  years: number[] = [];
  qualificationForm!: FormGroup;
  lastPanelOpen = true;
  extraPanelOpen = false;
  seniorPanelOpen = false;
  secondaryPanelOpen = false;
  constructor(
    private fb: FormBuilder,
    private registrationService: RegistrationService
  ) {
    for (let i = new Date().getFullYear(); i >= 1980; i--) {
      this.years.push(i);
    }
    this.qualificationForm = this.fb.group({
      lastQualification: this.createGroup(),
      extraQualification: this.createGroup(),
      seniorSecondary: this.createGroup(),
      secondary: this.createGroup()
    });
    const data = this.registrationService.getQualification();
    if (data) {
      this.qualificationForm.patchValue(data);
    }
  }
  ngOnInit() {
    this.qualificationForm.patchValue(this.registrationService.getQualification());
  }
  createGroup() {
    return this.fb.group({
      qualification: ['', Validators.required],
      year: ['', Validators.required],
      college: ['', Validators.required]
    });
  }
  next() {
    this.qualificationForm.markAllAsTouched();
    if (this.qualificationForm.get('lastQualification')?.invalid) {
      this.lastPanelOpen = true;
      this.extraPanelOpen = false;
      this.seniorPanelOpen = false;
      this.secondaryPanelOpen = false;

      return;
    }

    if (this.qualificationForm.get('extraQualification')?.invalid) {

      this.lastPanelOpen = false;
      this.extraPanelOpen = true;
      this.seniorPanelOpen = false;
      this.secondaryPanelOpen = false;

      return;
    }

    if (this.qualificationForm.get('seniorSecondary')?.invalid) {

      this.lastPanelOpen = false;
      this.extraPanelOpen = false;
      this.seniorPanelOpen = true;
      this.secondaryPanelOpen = false;

      return;
    }

    if (this.qualificationForm.get('secondary')?.invalid) {

      this.lastPanelOpen = false;
      this.extraPanelOpen = false;
      this.seniorPanelOpen = false;
      this.secondaryPanelOpen = true;

      return;
    }
    this.registrationService.saveQualification(this.qualificationForm.value);
    this.nextStep.emit();
  }

  back() {
    this.previousStep.emit();
  }

}
