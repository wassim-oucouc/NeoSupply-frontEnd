import {Component, Input} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-sales-order-card',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './order-card.component.html',
  standalone: true,
  styleUrl: './order-card.component.css'
})
export class OrderCardComponent {

  @Input() orderNumber : string  = "";
  @Input() orderDetails : string = "";
  @Input() orderStatus : string = "";
  @Input() orderType : string = "";
  @Input() customerInitial : string = "";
  @Input() warehouseName : string = "";
  @Input() totalProducts : string = "";
  @Input() customerLocation : string = "";
  @Input() orderDate : String = "";
  @Input() status : String = "";
  @Input() customerName : string = "";
  @Input() statusLabel : string ="" ;
  @Input() totalItems!: number;
  @Input() paymentStatus : string = "";
  @Input() paymentStatusLabel : string = "";
  protected totalAmount: string = "";



}
