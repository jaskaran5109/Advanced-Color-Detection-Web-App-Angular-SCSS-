import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Camera {
  private stream: MediaStream | null = null;

  async startCamera(): Promise<MediaStream> {
    this.stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false,
    });
    return this.stream;
  }

  stopCamera(): void {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
  }
}
