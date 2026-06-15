import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DataTablesModule, DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { TransaccionService } from '../../services/transaccion';
import { Transaccion } from '../../models/transaccion';

@Component({
  selector: 'app-transaccion-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTablesModule, RouterModule],
  templateUrl: './transaccion-list.html'
  })
export class TransaccionList implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, {static: false})
  dtElement!: DataTableDirective;
  
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject<any>();

  transacciones: Transaccion[] = [];
  
  // variables para los inputs de filtros
  filtroEmail: string = '';
  filtroOrigen: string = '';
  filtroDestino: string = '';

  constructor(
    private transaccionService: TransaccionService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 5,
      destroy: true
    };
    this.cargarTodas();
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  private procesarTabla(data: Transaccion[]) {
    if (this.dtElement && this.dtElement.dtInstance) {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.destroy();
        this.renderizarDatos(data);
      });
    } else {
      this.renderizarDatos(data);
    }
  }

  private renderizarDatos(data: Transaccion[]) {
    this.transacciones = data;
    this.cd.detectChanges();
    setTimeout(() => {
      this.dtTrigger.next(undefined);
    }, 50);
  }

  cargarTodas() {
    this.filtroEmail = '';
    this.filtroOrigen = '';
    this.filtroDestino = '';
    this.transaccionService.getTransacciones().subscribe({
      next: (data) => this.procesarTabla(data),
      error: (err) => console.error(err)
    });
  }

  filtrarPorEmail() {
    if (!this.filtroEmail.trim()) return;
    this.transaccionService.getTransaccionesByEmail(this.filtroEmail.trim()).subscribe({
      next: (data) => this.procesarTabla(data),
      error: (err) => console.error(err)
    });
  }

  filtrarPorIdiomas() {
    if (!this.filtroOrigen.trim() || !this.filtroDestino.trim()) {
      alert('Debes ingresar tanto el idioma de origen como el de destino');
      return;
    }
    this.transaccionService.getTransaccionesByIdiomas(this.filtroOrigen.trim(), this.filtroDestino.trim()).subscribe({
      next: (data) => this.procesarTabla(data),
      error: (err) => console.error(err)
    });
  }
}