import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'puntuacion'
})

export class PuntuacionPipe implements PipeTransform {
    transform(value: number): string {
        if (value === null || value === undefined) {
            return '0.0';
        }
        const roundedValue = Math.round(value * 10) / 10;
        return roundedValue.toFixed(1);
    }
}