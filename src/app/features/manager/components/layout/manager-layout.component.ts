import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from '@angular/router';
import { AuthServiceService } from '../../../../services/auth-service.service';

@Component({
    selector: 'app-manager-layout',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterOutlet, RouterLinkActive],
    templateUrl: './manager-layout.component.html',
    styleUrl: './manager-layout.component.css'
})
export class ManagerLayoutComponent {
    currentUser: any;
    sidebarOpen = true;

    constructor(
        private authService: AuthServiceService,
        private router: Router
    ) {
        this.currentUser = this.authService.getCurrentUser();
    }

    toggleSidebar(): void {
        this.sidebarOpen = !this.sidebarOpen;
    }

    logout(): void {
        this.authService.logout();
    }
}
