import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RegistrationService } from '../../services/registration.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { SuccessDialogComponent } from '../success-dialog/success-dialog.component';
import { MatIcon } from "@angular/material/icon";
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    SuccessDialogComponent, MatIcon],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  @Output() previousStep = new EventEmitter<void>();
  @Output() submitForm = new EventEmitter<void>();
  profileForm!: FormGroup;
  passportFile!: File;
  constructor(
    private fb: FormBuilder,
    private registrationService: RegistrationService,
    private dialog: MatDialog
  ) {

    this.profileForm = this.fb.group({
      about: ['', Validators.required],
      documents: this.fb.array([
        this.createDocument()
      ])
    });
    const data = this.registrationService.getProfile();
    if (data) {
      this.profileForm.patchValue(data);
    }
  }

  createDocument() {
    return this.fb.group({
      documentName: ['', Validators.required],
      file: [null, Validators.required]
    });
  }

  get documents() {
    return this.profileForm.get('documents') as FormArray;
  }

  addDocument() {
    this.documents.push(
      this.createDocument()
    );
  }

  removeDocument(index: number) {
    this.documents.removeAt(index);
  }

  passportUpload(event: any) {
    this.passportFile = event.target.files[0];
  }

  documentUpload(event: any, index: number) {
    const file = event.target.files[0];
    this.documents.at(index).patchValue({
      file: file
    });
  }

  back() {
    this.previousStep.emit();
  }

  submit() {
    if (this.profileForm.valid) {
      this.registrationService.saveProfile({
        ...this.profileForm.value,
        passport: this.passportFile
      });
      const allData = {
        basicInfo: this.registrationService.getBasicInfo(),
        qualification: this.registrationService.getQualification(),
        profile: this.registrationService.getProfile()
      };
      this.dialog.open(
        SuccessDialogComponent,
        {
          width: '700px',
          disableClose: true,
          data: allData
        }
      );
    } else {
      this.profileForm.markAllAsTouched();
    }
  }
}
