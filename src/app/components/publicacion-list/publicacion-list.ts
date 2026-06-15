import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DataTablesModule, DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { PublicacionService } from '../../services/publicacion';
import { Publicacion } from '../../models/publicacion';

@Component({
  selector: 'app-publicacion-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTablesModule, RouterModule],
  templateUrl: './publicacion-list.html'
})
export class PublicacionList implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, {static: false})
  dtElement!: DataTableDirective;
  
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject<any>();

  publicaciones: Publicacion[] = [];

  // inputs para la búsqueda combinada
  txtBusqueda: string = '';
  chkVigente: any = 'todos';

  constructor(
    private publicacionService: PublicacionService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 5,
      destroy: true
    };
    this.listarTodas();
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  private cargarTabla(data: Publicacion[]) {
    if (this.dtElement?.dtInstance) {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.destroy();
        this.inyectarDatos(data);
      });
    } else {
      this.inyectarDatos(data);
    }
  }

  private inyectarDatos(data: Publicacion[]) {
    this.publicaciones = data;
    this.cd.detectChanges();
    setTimeout(() => {
      this.dtTrigger.next(undefined);
    }, 50);
  }

  listarTodas() {
    this.txtBusqueda = '';
    this.chkVigente = 'todos';
    this.publicacionService.getPublicaciones().subscribe({
      next: (data) => this.cargarTabla(data),
      error: (err) => console.error(err)
    });
  }

  // ejecuta la búsqueda combinada usando los filtros definidos
  ejecutarBusquedaCombinada() {
    let busquedaVigente: boolean | undefined = undefined;
    if (this.chkVigente === 'true') busquedaVigente = true;
    if (this.chkVigente === 'false') busquedaVigente = false;

    this.publicacionService.buscarPublicaciones(this.txtBusqueda.trim(), busquedaVigente).subscribe({
      next: (data) => this.cargarTabla(data),
      error: (err) => console.error(err)
    });
  }

  eliminar(pub: Publicacion) {
    if (!pub.id) return;
    if (confirm(`¿Deseas eliminar la publicación "${pub.titulo}"?`)) {
      this.publicacionService.deletePublicacion(pub.id).subscribe({
        next: () => this.ejecutarBusquedaCombinada(),
        error: (err) => console.error(err)
      });
    }
  }

  editar(pub: Publicacion) {
    if (pub.id) {
      this.router.navigate(['/publicacion-form', pub.id]);
    }
  }
}