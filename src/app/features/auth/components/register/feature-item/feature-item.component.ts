import { Component } from '@angular/core';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-feature-item',
  imports: [
    NgClass
  ],
  standalone: true,
  templateUrl: './feature-item.component.html',
  styleUrl: './feature-item.component.css'
})
export class FeatureItemComponent {

  title : string = "NeoSupply";
  description : string = "NeoSupply application";
  color : string = "red";
}
