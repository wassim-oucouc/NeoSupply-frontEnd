import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthServiceService } from '../../../../../services/auth-service.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-client-header',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './client-header.component.html',
    styleUrl: './client-header.component.css'
})
export class ClientHeaderComponent {
    user: any;

    constructor(
        private authService: AuthServiceService,
        private router: Router
    ) {
        this.user = this.authService.getCurrentUser();
    }

    logout(): void {
        this.authService.logout();
    }
}
