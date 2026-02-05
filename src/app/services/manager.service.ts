import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ManagerApi } from '../api/ManagerApi';

@Injectable({
    providedIn: 'root'
})
export class ManagerService {

    constructor(private managerApi: ManagerApi) { }

    findAll(): Observable<any> {
        return this.managerApi.findAll();
    }

    create(manager: any): Observable<any> {
        return this.managerApi.create(manager);
    }
}
