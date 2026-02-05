import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthServiceService } from '../../../../services/auth-service.service';

@Component({
  selector: 'app-manager-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manager-header.component.html',
  styleUrl: './manager-header.component.css'
})
export class ManagerHeaderComponent implements OnInit {
  userProfile: any;

  constructor(private authService: AuthServiceService) { }

  ngOnInit(): void {
    this.userProfile = this.authService.getCurrentUser();
  }
}
