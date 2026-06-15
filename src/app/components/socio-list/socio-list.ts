import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DataTablesModule, DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { SocioService } from '../../services/socio'; 
import { Socio } from '../../models/socio';

@Component({
  selector: 'app-socio-list',
  standalone: true,
  imports: [CommonModule, DataTablesModule, RouterModule],
  templateUrl: './socio-list.html'
})
export class SocioList implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, {static: false})
  dtElement!: DataTableDirective;
  
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject<any>();

  socios: Socio[] = [];
  mostrandoActivos: boolean = false;

  constructor(
    private socioService: SocioService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 5,
      destroy: true 
    };
    this.getSocios();
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  private cargarTabla(data: Socio[]) {
    // si la tabla ya existe, la destruimos primero
    if (this.dtElement && this.dtElement.dtInstance) {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.destroy();
        this.aplicarDatos(data);
      });
    } else {
      // si es la primera carga
      this.aplicarDatos(data);
    }
  }

  private aplicarDatos(data: Socio[]) {
    this.socios = data;
    
    // forzamos a Angular a inyectar el *ngFor en el HTML
    this.cd.detectChanges();

    // le damos un respiro de 50ms a DataTables para que lea el HTML, tuve estancado acá
    setTimeout(() => {
      this.dtTrigger.next(undefined);
    }, 50);
  }

  getSocios() {
    this.mostrandoActivos = false;
    this.socioService.getSocios().subscribe({
      next: (data) => this.cargarTabla(data),
      error: (err) => console.error('Error al traer todos:', err)
    });
  }

  getSociosActivos() {
    this.mostrandoActivos = true;
    this.socioService.getSociosActivos().subscribe({
      next: (data) => this.cargarTabla(data),
      error: (err) => console.error('Error al traer activos:', err)
    });
  }

  eliminarSocio(socio: Socio) {
    if (!socio.id) return;
    if (confirm(`¿Estás seguro de eliminar a ${socio.nombre}?`)) {
      this.socioService.deleteSocio(socio.id).subscribe({
        next: () => this.mostrandoActivos ? this.getSociosActivos() : this.getSocios(),
        error: (err) => console.error('Error al eliminar', err)
      });
    }
  }

  editarSocio(socio: Socio) {
    if (socio.id) {
      this.router.navigate(['/socio-form', socio.id]);
    }
  }
}