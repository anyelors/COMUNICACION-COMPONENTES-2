import { Component, ViewChild } from '@angular/core';
import { Hijo } from '../hijo/hijo';

@Component({
  selector: 'app-padre',
  imports: [Hijo],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre {

  @ViewChild("h1") hijo1:Hijo;
  @ViewChild("h2") hijo2:Hijo;

  colorHijo1:string="#FFCC00";
  colorHijo2:string="#00CCFF";

  mensaje:string;


  espiarHijo1():void{
    this. mensaje = this.hijo1.metodoHijo();
  }

    espiarHijo2():void{
    this. mensaje = this.hijo2.metodoHijo();
  }



}
