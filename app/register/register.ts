import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

// Material Modules
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'; // Added component 1
import { MatTooltipModule } from '@angular/material/tooltip';       // Added component 2
import { MatToolbarModule } from '@angular/material/toolbar';       // Added component 3

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    MatButtonModule, MatCheckboxModule, MatFormFieldModule,
    MatInputModule, MatSliderModule, MatRadioModule,
    MatDatepickerModule, MatNativeDateModule, MatIconModule,
    MatSelectModule, MatDividerModule, MatCardModule,
    MatSlideToggleModule, MatTooltipModule, MatToolbarModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  // UI State Properties
  isDarkMode = false;
  submitted = false;

  // Slider Properties (Fixes TS2339 for minSkillLevel/maxSkillLevel)
  minSkillLevel = 1;
  maxSkillLevel = 10;

  // Dropdown Options (Fixes TS2339 for notifications)
  notifications = [
    { value: 'email', viewValue: 'Email' },
    { value: 'sms', viewValue: 'SMS' },
    { value: 'push', viewValue: 'Push Notification' }
  ];

  // Custom Validator: Accept only birth year 2006 and below
  yearValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value) {
      const date = new Date(control.value);
      return date.getFullYear() <= 2006 ? null : { tooYoung: true };
    }
    return null;
  }

  // Form Group with custom alphanumeric/start-with-letter validation
  formdata: FormGroup = new FormGroup({
    userName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^[a-zA-Z][a-zA-Z0-9]*$/) // Starts with letter, alphanumeric only
    ]),
    gender: new FormControl('', [Validators.required]),
    birthDate: new FormControl(null, [Validators.required, this.yearValidator]),
    address: new FormControl(''),
    angularSkillLevel: new FormControl(5),
    notification: new FormControl('', [Validators.required]),
    agree: new FormControl(false, [Validators.requiredTrue])
  });

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
  }

  onClickSubmit() {
    if (this.formdata.valid) {
      this.submitted = true;
      console.log('Form Submitted successfully', this.formdata.value);
    }
  }
}
