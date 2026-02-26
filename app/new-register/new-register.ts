import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

// Material Imports
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatStepperModule, MatStepper } from '@angular/material/stepper';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-new-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatButtonModule, MatInputModule,
    MatFormFieldModule, MatDatepickerModule, MatNativeDateModule,
    MatRadioModule, MatSliderModule, MatCheckboxModule, MatSlideToggleModule,
    MatStepperModule, MatChipsModule, MatExpansionModule, MatIconModule,
    MatToolbarModule, MatCardModule, MatSnackBarModule, MatMenuModule
  ],
  templateUrl: './new-register.html',
  styleUrl: './new-register.css'
})
export class NewRegister {
  @ViewChild('stepper') stepper!: MatStepper;

  isDarkMode = false;
  submitted = false;
  interests: string[] = ['AI & Robotics', 'Cybersecurity', 'Cloud Systems', 'Fullstack'];

  constructor(private _snackBar: MatSnackBar) {}

  formdata = new FormGroup({
    accountInfo: new FormGroup({
      userName: new FormControl('', [Validators.required]),
      password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^[a-zA-Z][a-zA-Z0-9]*$/)
      ]),
    }),
    personalInfo: new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      birthDate: new FormControl<Date | null>(null, [Validators.required, this.yearValidator]),
      gender: new FormControl('', [Validators.required]),
    }),
    additionalInfo: new FormGroup({
      address: new FormControl(''),
      skillLevel: new FormControl(5),
      agree: new FormControl(false, [Validators.requiredTrue])
    })
  });

  yearValidator(control: AbstractControl): ValidationErrors | null {
    const dateValue = control.value;
    if (dateValue) {
      const year = new Date(dateValue).getFullYear();
      // Logic: Must be born in 2006 or earlier
      return year > 2006 ? { tooYoung: true } : null;
    }
    return null;
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
  }

  onSubmit() {
    if (this.formdata.valid) {
      this.submitted = true;
      this._snackBar.open('Registration Saved Successfully!', 'Close', {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
        panelClass: this.isDarkMode ? ['dark-snackbar'] : []
      });
    }
  }

  resetForm() {
    this.submitted = false;
    this.formdata.reset({
      additionalInfo: { skillLevel: 5, agree: false }
    });
    if (this.stepper) {
      this.stepper.reset();
    }
  }
}
