import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SocioService } from '../../services/socio';
import { Socio } from '../../models/socio';

@Component({
  selector: 'app-socio-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './socio-form.html'
})
export class SocioForm implements OnInit {
  socio: Socio = {
    nombre: '',
    apellido: '',
    dni: '',
    numeroSocio: 0,
    activo: true,
    foto: ''
  };
  
  accion: 'agregar' | 'modificar' = 'agregar';
  socioId: number | null = null;

  constructor(
    private activeRoute: ActivatedRoute,
    private socioService: SocioService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.activeRoute.params.subscribe(params => {
      const idParam = params['id'];
      if (idParam === 'new' || idParam === '0' || idParam === undefined) {
        this.accion = 'agregar';
        this.socioId = null;
      } else {
        this.accion = 'modificar';
        this.socioId = Number(idParam);
        this.cargarSocio(this.socioId);
      }
    });
  }

  cargarSocio(id: number) {
    this.socioService.getSocios().subscribe({
      next: (data) => {
        const socioEncontrado = data.find(s => s.id === id);
        if (socioEncontrado) {
          this.socio = socioEncontrado;
          this.cd.detectChanges();
        }
      },
      error: (err) => console.error('Error al cargar socio', err)
    });
  }

  guardarSocio() {
    if (this.accion === 'agregar') {
      this.socioService.createSocio(this.socio).subscribe({
        next: () => this.router.navigate(['/socios']),
        error: (err) => console.error('Error al crear', err)
      });
    } else if (this.socioId !== null) {
      this.socioService.updateSocio(this.socioId, this.socio).subscribe({
        next: () => this.router.navigate(['/socios']),
        error: (err) => console.error('Error al actualizar', err)
      });
    }
  }
}