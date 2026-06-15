import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EmpleadoService } from '../../services/empleado';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './empleado-form.html'
})
export class EmpleadoForm {
  empleado: Empleado = { apellido: '', nombre: '', dni: '', email: '' };

  constructor(private empleadoService: EmpleadoService, private router: Router) {}

  guardar() {
    this.empleadoService.createEmpleado(this.empleado).subscribe({
      next: () => {
        alert('Empleado registrado con éxito');
        this.router.navigate(['/publicaciones']);
      },
      error: (err) => alert('Error: ' + err.error.msg)
    });
  }
}