import { AfterViewInit, Component, ElementRef, OnDestroy, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Camera } from './services/camera';
import { ColorDetection } from './services/color-detection';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('video') video!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;

  colorHex = '#000000';
  colorRgb = 'rgb(0,0,0)';

  private ctx!: CanvasRenderingContext2D;

  constructor(private camera: Camera, private colorService: ColorDetection) {}

  ngOnDestroy(): void {
    this.camera.stopCamera();
  }

  async ngAfterViewInit() {
    const stream = await this.camera.startCamera();
    this.video.nativeElement.srcObject = stream;

    this.ctx = this.canvas.nativeElement.getContext('2d')!;
  }

  onMove(event: MouseEvent) {
    const canvas = this.canvas.nativeElement;
    const rect = canvas.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    this.ctx.drawImage(this.video.nativeElement, 0, 0, canvas.width, canvas.height);

    const color = this.colorService.getColor(this.ctx, x, y);
    this.colorHex = color.hex;
    this.colorRgb = color.rgb;
  }
}
