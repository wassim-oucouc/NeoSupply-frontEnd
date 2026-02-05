import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
    id: number;
    type: 'success' | 'error' | 'warning' | 'info';
    title: string;
    message?: string;
}

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    private toasts: Toast[] = [];
    private toastsSubject = new BehaviorSubject<Toast[]>([]);
    private idCounter = 0;

    toasts$ = this.toastsSubject.asObservable();

    private show(type: Toast['type'], title: string, message?: string, duration = 5000) {
        const id = ++this.idCounter;
        const toast: Toast = { id, type, title, message };

        this.toasts = [...this.toasts, toast];
        this.toastsSubject.next(this.toasts);

        if (duration > 0) {
            setTimeout(() => this.remove(id), duration);
        }

        return id;
    }

    success(title: string, message?: string) {
        return this.show('success', title, message);
    }

    error(title: string, message?: string) {
        return this.show('error', title, message, 8000);
    }

    warning(title: string, message?: string) {
        return this.show('warning', title, message);
    }

    info(title: string, message?: string) {
        return this.show('info', title, message);
    }

    remove(id: number) {
        this.toasts = this.toasts.filter(t => t.id !== id);
        this.toastsSubject.next(this.toasts);
    }

    clear() {
        this.toasts = [];
        this.toastsSubject.next([]);
    }
}
