import { Component, Input } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-password-input',
  templateUrl: './password-input.component.html',
  imports: [
    ReactiveFormsModule,
    CommonModule,
  ],
  styleUrl: './password-input.component.css'
})
export class PasswordInputComponent {
  @Input() form!: FormGroup
  @Input() placeholder: String = "";
  @Input() controlName!: string;
  label: String = "";
  protected control!: FormControl;

  showPassword: boolean = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  ngOnInit() {


    if (this.form && this.controlName) {
      this.control = this.form.get(this.controlName) as FormControl;
    }

  }

  protected readonly FormControl = FormControl;
}
