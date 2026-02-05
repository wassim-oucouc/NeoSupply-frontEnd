import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClientHeaderComponent } from '../client-header/client-header.component';
import { ClientSidebarComponent } from '../client-sidebar/client-sidebar.component';

@Component({
    selector: 'app-client-layout',
    standalone: true,
    imports: [RouterOutlet, ClientHeaderComponent, ClientSidebarComponent],
    templateUrl: './client-layout.component.html',
    styleUrl: './client-layout.component.css'
})
export class ClientLayoutComponent { }
