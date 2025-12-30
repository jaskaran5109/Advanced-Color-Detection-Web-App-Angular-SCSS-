import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ColorDetection {
  
  getColor(ctx: CanvasRenderingContext2D, x: number, y: number) {
    const pixel = ctx.getImageData(x, y, 1, 1).data;

    const r = pixel[0];
    const g = pixel[1];
    const b = pixel[2];

    return {
      rgb: `rgb(${r}, ${g}, ${b})`,
      hex: this.rgbToHex(r, g, b),
    };
  }

  private rgbToHex(r: number, g: number, b: number): string {
    return ('#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')).toUpperCase();
  }
}
