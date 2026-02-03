// src/app/services/persona.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona } from '../interfaces/persona';

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  private apiUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) { }

  getPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.apiUrl}/personas/`);
  }

  createPersona(persona: Omit<Persona, 'pais'>, pais_id: number): Observable<Persona> {
    const createUrl = `${this.apiUrl}/paises/${pais_id}/personas/`;
    return this.http.post<Persona>(createUrl, persona);
  }
}
