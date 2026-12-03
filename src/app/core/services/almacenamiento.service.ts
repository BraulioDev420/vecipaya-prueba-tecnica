
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class AlmacenamientoService {

    guardar<T>(clave: string, datos: T): void {
        localStorage.setItem(clave, JSON.stringify(datos));
    }

    obtener<T>(clave: string): T | null {
        const datos = localStorage.getItem(clave);

        if (datos !== null) {
            return JSON.parse(datos) as T;
        }

        return null;
    }

    eliminar(clave: string): void {
        localStorage.removeItem(clave);
    }
}
