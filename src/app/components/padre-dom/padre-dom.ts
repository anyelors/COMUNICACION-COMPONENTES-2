import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-padre-dom',
  imports: [],
  templateUrl: './padre-dom.html',
  styleUrl: './padre-dom.css',
})
export class PadreDOM {

  @ViewChild('elP') elParrafo: ElementRef;
  @ViewChild('elS') elSpan: ElementRef;
  @ViewChild('elI') elInput: ElementRef;

  modificaP(): void {
    this.elParrafo.nativeElement.innerHTML = "Purpura Profunda";
  }

  modificaS(): void {
    this.elSpan.nativeElement.innerHTML = "Floy Pink";
  }
  
  modificaI(): void {
    this.elInput.nativeElement.value = "Magenta";
  }


}