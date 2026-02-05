export interface User {
    id?: number;
    prenom: string;
    nom: string;
    email: string;
    password?: string;
    roles: string[];
    active: boolean;
}
