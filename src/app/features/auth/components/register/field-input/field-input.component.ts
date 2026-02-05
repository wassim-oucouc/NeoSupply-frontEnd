import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-field-input',
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true,
  templateUrl: './field-input.component.html',
  styleUrls: ['./field-input.component.css']
})
export class FieldInputComponent implements OnInit {

  @Input() form!: FormGroup;
  @Input() type: string = 'text';
  @Input() placeholder: string = ' ';
  @Input() controlName!: string;
  @Input() label: string = '';
  @Input() icon: 'email' | 'user' | 'phone' | 'building' = 'user';
  protected control!: FormControl;

  constructor() { }

  ngOnInit() {

    if (this.form && this.controlName) {
      this.control = this.form.get(this.controlName) as FormControl;
    }
  }

}
