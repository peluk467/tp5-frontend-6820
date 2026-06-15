import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TransaccionService } from '../../services/transaccion';
import { Transaccion } from '../../models/transaccion';

@Component({
  selector: 'app-transaccion-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './transaccion-form.html'
})
export class TransaccionForm {
  transaccion: Transaccion = {
    idiomaOrigen: '',
    textoOrigen: '',
    idiomaDestino: '',
    textoDestino: '',
    emailCliente: ''
  };

  constructor(
    private transaccionService: TransaccionService,
    private router: Router
  ) {}

  guardarTransaccion() {
    this.transaccionService.createTransaccion(this.transaccion).subscribe({
      next: (res) => {
        alert('Transacción guardada exitosamente');
        this.router.navigate(['/transacciones']); // redirige al log de transacciones
      },
      error: (err) => {
        console.error(err);
        alert('Error al registrar: ' + err.error.msg);
      }
    });
  }
}