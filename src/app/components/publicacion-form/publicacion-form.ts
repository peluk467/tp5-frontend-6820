import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PublicacionService } from '../../services/publicacion';
import { EmpleadoService } from '../../services/empleado';
import { Publicacion } from '../../models/publicacion';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-publicacion-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './publicacion-form.html'
})
export class PublicacionForm implements OnInit {
  publicacion: Publicacion = {
    titulo: '', contenido: '', imagenAsociada: '', fechaPublicacion: '', vigente: true, empleadoId: undefined
  };
  empleados: Empleado[] = [];
  esEdicion: boolean = false;

  constructor(
    private publicacionService: PublicacionService,
    private empleadoService: EmpleadoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // cargar empleados para el select dropdown
    this.empleadoService.getEmpleados().subscribe(data => this.empleados = data);

    // comprobar si recibimos un ID por parámetro, a edicion
    const id = this.route.snapshot.params['id'];
    if (id && id !== 'new') {
      this.esEdicion = true;
      this.publicacionService.getPublicaciones().subscribe(list => {
        const encontrada = list.find(p => p.id == id);
        if (encontrada) this.publicacion = { ...encontrada };
      });
    }
  }

  // transforma la imagen seleccionada a string Base64
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.publicacion.imagenAsociada = reader.result as string; // Aquí se guarda la Base64 completa
      };
      reader.readAsDataURL(file);
    }
  }

  guardar() {
  if (this.esEdicion && this.publicacion.id) {
    this.publicacionService.updatePublicacion(this.publicacion.id, this.publicacion).subscribe({
      next: () => {
        alert('Publicación modificada exitosamente');
        this.router.navigate(['/publicaciones']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al modificar la publicación. Revisa la consola.');
      }
    });
  } else {
    this.publicacionService.createPublicacion(this.publicacion).subscribe({
      next: () => {
        alert('Publicación creada exitosamente');
        this.router.navigate(['/publicaciones']);
      },
      error: (err) => {
        console.error(err);
        alert('Error al crear la publicación. ¡Es posible que la imagen sea demasiado pesada para el servidor!');
      }
    });
  }
  }
}