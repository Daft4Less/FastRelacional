import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PaisService } from './services/pais.service';
import { PersonaService } from './services/persona.service';
import { Pais } from './interfaces/pais';
import { Persona } from './interfaces/persona';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  title = 'FastRelacional';

  // Inyección de servicios
  private paisService = inject(PaisService);
  private personaService = inject(PersonaService);

  // Señales para manejar el estado
  paises = signal<Pais[]>([]);
  personas = signal<Persona[]>([]);

  // Estado para los formularios
  newPaisNombre: string = '';
  newPersona: Omit<Persona, 'pais'> = {
    cedula: '',
    nombre: '',
    direccion: '',
    pais_id: undefined
  };

  ngOnInit(): void {
    this.loadPaises();
    this.loadPersonas();
  }

  // Cargar todos los países
  loadPaises() {
    this.paisService.getPaises().subscribe({
      next: (data) => this.paises.set(data),
      error: (err) => console.error('Error al cargar países:', err)
    });
  }

  // Cargar todas las personas
  loadPersonas() {
    this.personaService.getPersonas().subscribe({
      next: (data) => this.personas.set(data),
      error: (err) => console.error('Error al cargar personas:', err)
    });
  }

  // Crear un nuevo país
  createPais() {
    if (!this.newPaisNombre.trim()) return;
    this.paisService.createPais(this.newPaisNombre).subscribe({
      next: () => {
        this.loadPaises(); // Recargar la lista de países
        this.newPaisNombre = ''; // Limpiar el campo
      },
      error: (err) => console.error('Error al crear país:', err)
    });
  }

  // Crear una nueva persona
  createPersona() {
    const { cedula, nombre, pais_id } = this.newPersona;
    if (!cedula?.trim() || !nombre?.trim() || pais_id === undefined) {
      alert('Cédula, nombre y país son requeridos.');
      return;
    }

    this.personaService.createPersona(this.newPersona, pais_id).subscribe({
      next: () => {
        this.loadPersonas(); // Recargar la lista
        // Resetear el formulario
        this.newPersona = {
          cedula: '',
          nombre: '',
          direccion: '',
          pais_id: undefined
        };
      },
      error: (err) => {
        console.error('Error al crear persona:', err);
        alert(`Error: ${err.error.detail}`);
      }
    });
  }
}
