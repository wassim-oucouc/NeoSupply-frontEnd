import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
    selector: 'app-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './modal.component.html',
    styleUrl: './modal.component.css',
    animations: [
        trigger('fadeIn', [
            transition(':enter', [
                style({ opacity: 0 }),
                animate('200ms ease-out', style({ opacity: 1 }))
            ]),
            transition(':leave', [
                animate('150ms ease-in', style({ opacity: 0 }))
            ])
        ]),
        trigger('slideIn', [
            transition(':enter', [
                style({ opacity: 0, transform: 'scale(0.95) translateY(-20px)' }),
                animate('250ms ease-out', style({ opacity: 1, transform: 'scale(1) translateY(0)' }))
            ]),
            transition(':leave', [
                animate('150ms ease-in', style({ opacity: 0, transform: 'scale(0.95) translateY(-20px)' }))
            ])
        ])
    ]
})
export class ModalComponent {
    @Input() isOpen = false;
    @Input() title = '';
    @Input() subtitle = '';
    @Input() iconClass = '';
    @Input() showFooter = true;
    @Input() hasCustomFooter = false;
    @Input() closeOnBackdrop = true;
    @Output() closed = new EventEmitter<void>();

    @HostListener('document:keydown.escape')
    onEscapePress() {
        if (this.isOpen) {
            this.close();
        }
    }

    close() {
        this.closed.emit();
    }

    onBackdropClick(event: MouseEvent) {
        if (this.closeOnBackdrop && event.target === event.currentTarget) {
            this.close();
        }
    }
}
