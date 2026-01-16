import { AfterViewInit, Component, ElementRef, inject, Renderer2, ViewChild } from '@angular/core';

@Component({
  selector: 'app-padre-renderer2',
  imports: [],
  templateUrl: './padre-renderer2.html',
  styleUrl: './padre-renderer2.css',
})
export class PadreRenderer2 implements AfterViewInit {

  @ViewChild('miParrafo') elParrafo: ElementRef;
  @ViewChild('miSpan') elSpan: ElementRef;
  @ViewChild('miInput') elInput: ElementRef;
  @ViewChild('miLista') laLista: ElementRef;
  @ViewChild('contenedor') elContenedor: ElementRef;
  @ViewChild('otroParrafo') elOtroParrafo: ElementRef;

  private _renderer2:Renderer2 = inject(Renderer2);

  ngAfterViewInit(): void {
    
    //SET ATRUBUTE
    this._renderer2.setAttribute(this.elParrafo.nativeElement, 'class', 'letra-blanca fondo-rojo');

  }

  anadirClases():void{
    this._renderer2.addClass(this.elParrafo.nativeElement, 'crear-padding');
  }

  eliminarParrafo():void{
    this._renderer2.removeChild(this.elContenedor.nativeElement, this.elOtroParrafo.nativeElement);
  }

  quitarClases():void{
    this._renderer2.removeClass(this.elParrafo.nativeElement, 'letra-blanca');
  }

  crearElemento():void{
    const nuevoLi = this._renderer2.createElement('li');
    const texto = this._renderer2.createText('Soy un li nuevo');
    this._renderer2.appendChild(nuevoLi, texto);
    this._renderer2.appendChild(this.laLista.nativeElement, nuevoLi);
  }

  anadirEstilo():void{
    this._renderer2.setStyle(this.laLista.nativeElement, 'border-left', '10px solid chartreuse');
  }

  anadirFondoVerde(edom:HTMLElement):void{
    const elemento:ElementRef = new ElementRef(edom);
    this._renderer2.setStyle(elemento.nativeElement, 'background-color', 'lightgreen');
  }



}
