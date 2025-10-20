import { Component } from '@angular/core';
import { Calendarioserv } from '../../servicios/calendarioserv';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-calendario',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css'
})
export class Calendario {

  fechas: any = [];
  mensaje = "";
  fechaCompleta = "";

  cel = "+5491130479419";
  url = "";

  mensajeHorario = "";

  formularioTurno = new FormGroup({
    horario: new FormControl('')
  })

  constructor(public calenServ: Calendarioserv){}

  ngOnInit(): void {
    this.calenServ.obtenerFechaActual();
  }

  mostrarDia(dia: any){
    this.fechaCompleta = dia;
    this.mensaje = "El dia seleccionado es "+dia;
  }

  pedirTurno(){
    if(this.formularioTurno.value['horario'] == ""){
      this.mensajeHorario = "No se ingreso horario";
    }else{
      this.url = "https://wa.me/"+this.cel+"?text=Hola!%20%F0%9F%91%8B%20%20Quiero%20reservar%20un%20turno%20para%20la%20fecha%20"+this.fechaCompleta+"%20a%20las%20"+this.formularioTurno.value['horario']+"hs.";
      window.open(this.url, "_blank");
    }
  }

}
