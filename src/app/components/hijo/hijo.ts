import { Component, Input, input } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-hijo',
  imports: [NgStyle],
  templateUrl: './hijo.html',
  styleUrl: './hijo.css',
})
export class Hijo {

  @Input() color:string;
  @Input() nombre:string;


  metodoHijo():string{

    return "Hola desde un método del hijo: " + this.nombre;

  }

}
