import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './custom-form.html',
  styleUrl: './custom-form.css',
})
export class CustomForm {
  projectForm: FormGroup;
  submitted = false;
  displayData: any = null;

  constructor(private fb: FormBuilder) {
    this.projectForm = this.fb.group({
      projectName: ['', [Validators.required, Validators.minLength(5)]],
      clientEmail: ['', [Validators.required, Validators.email]],
      priority: ['', Validators.required],
      projectType: ['Internal', Validators.required], // Radio buttons
      deadline: ['', Validators.required],
      budgetRange: ['', Validators.required],
      brief: ['', [Validators.required, Validators.maxLength(200)]]
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.projectForm.valid) {
      this.displayData = this.projectForm.value;
      console.log('Project Brief Created:', this.displayData);
    } else {
      this.projectForm.markAllAsTouched();
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.projectForm.get(controlName);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }
}
