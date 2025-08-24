import { Component, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-acknowledge',
  imports: [],
  templateUrl: './acknowledge.html',
  styleUrl: './acknowledge.scss',
})
export class Acknowledge {
  private dialogRef = inject(MatDialogRef<Acknowledge>);

  onYesClick() {
    this.dialogRef.close(true);
  }

  onNoClick() {
    this.dialogRef.close(false);
  }
}
