import { Injectable } from '@angular/core';
import moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class Calendarioserv {
  

 diasSemanales: any = [ "lunes", "martes", "miercoles", "jueves", "viernes", "sabado","domingo" ];

    monthSelect: any[] = [];
    fechaSeleccionadaServ: any;

    nombreDiaActualEsServ: any;
    numeroDiaActualEsServ: any;

    nombreMesActualEsServ: any;
    numeroMesActualEsServ: any;

    fechaCompletaActual: any;
    nombreMesActual: any;

    fechaMostradaEnTurno: any;

    nuevoIndice = 0;


    tareaIngresadaDetalle: string =  "";
    tareaIngresadaBool: boolean = true;

    // fechaNumerica2:[string] = [""];

    fechaNumerica:[any][any] = [[], []];
  
    constructor() {
        moment.locale('es');
        this.nombreDiaActualEsServ = moment(new Date()).format('dddd');
        this.numeroDiaActualEsServ = moment(new Date()).format('DD');
        this.nombreMesActualEsServ = moment(new Date()).format('MMMM');
        this.numeroMesActualEsServ = moment(new Date()).format('MM');
    }

    obtenerFechaActual(){
        moment.locale('es')
        this.nombreMesActual = moment(new Date()).format('MMMM');
        this.fechaCompletaActual = moment(new Date()).format('DD-MM-YYYY');
        
        this.fechaMostradaEnTurno = moment(new Date()).format('DD-MM-YYYY');
        this.getDaysFromDate(moment().format("MM"), moment().format("YYYY"));
    }

    getDaysFromDate( month: any, year: any){
        const startDate = moment.utc((new Date(`${year}/${month}/01`)));
        const endDate = startDate.clone().endOf('month');
        this.fechaSeleccionadaServ = startDate;
        const diffday = endDate.diff(startDate, 'days', true);
        const numberDays  = Math.round(diffday);

        const arrayDays = Object.keys([...Array(numberDays)]).map((a: any) => {
          
            a = parseInt(a) + 1;
          
            const dayObject = moment.utc((new Date(`${year}-${month}-${a}`)));

        
            return {
                fechaCompleta: dayObject.format("DD-MM-YYYY"),
                nameDia: dayObject.format("dddd"),
                numeroDia: dayObject.format("DD"),
                nameMes: dayObject.format("MMMM"),
                numeroMes: dayObject.format("MM"),
                nameAno: dayObject.format("YYYY"),
                value: a,
                indexWeek: dayObject.isoWeekday()
            };
        });
        this.monthSelect = arrayDays;
    }


    cambiarMes(flag: any){
        if(flag <0 ){
            const nextDate = this.fechaSeleccionadaServ.clone().subtract(1, 'month');
            this.nombreMesActualEsServ = nextDate.format('MMMM');
            this.getDaysFromDate(nextDate.format('MM'), nextDate.format('YYYY'));
        } else {
            const nextDate = this.fechaSeleccionadaServ.clone().add(1, 'month');
            this.nombreMesActualEsServ = nextDate.format('MMMM');
            this.getDaysFromDate(nextDate.format('MM'), nextDate.format('YYYY'));
        }
    }

}
