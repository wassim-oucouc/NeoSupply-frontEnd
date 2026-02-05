import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './confirm-dialog.component.html',
    styleUrl: './confirm-dialog.component.css',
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
        trigger('scaleIn', [
            transition(':enter', [
                style({ opacity: 0, transform: 'scale(0.9)' }),
                animate('250ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
            ]),
            transition(':leave', [
                animate('150ms ease-in', style({ opacity: 0, transform: 'scale(0.9)' }))
            ])
        ])
    ]
})
export class ConfirmDialogComponent {
    @Input() isOpen = false;
    @Input() title = 'Confirmation';
    @Input() message = 'Êtes-vous sûr ?';
    @Input() confirmText = 'Confirmer';
    @Input() cancelText = 'Annuler';
    @Input() type: 'warning' | 'danger' | 'info' = 'warning';
    @Output() confirmed = new EventEmitter<void>();
    @Output() cancelled = new EventEmitter<void>();

    onConfirm() {
        this.confirmed.emit();
    }

    onCancel() {
        this.cancelled.emit();
    }
}
