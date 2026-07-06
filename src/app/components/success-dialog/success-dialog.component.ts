import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import {

  MAT_DIALOG_DATA,

  MatDialogModule,

  MatDialogRef

} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-success-dialog',
  standalone: true,
  imports: [CommonModule,

    MatDialogModule,

    MatButtonModule],
  templateUrl: './success-dialog.component.html',
  styleUrl: './success-dialog.component.scss'
})
export class SuccessDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<SuccessDialogComponent>,
    @Inject(MAT_DIALOG_DATA)
    public data: any
  ) { }

  close() {
    this.dialogRef.close();
  }
}
