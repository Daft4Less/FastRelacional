# FastRelacional (Frontend)

Este proyecto es una aplicación frontend desarrollada con Angular 20. Sirve como interfaz de usuario para interactuar con una API de backend (presumiblemente FastAPI, dado el nombre) para gestionar Personas y Países.

Este README proporciona una guía paso a paso para configurar y ejecutar el proyecto, así como para realizar modificaciones.

## 1. Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente:

*   **Node.js y npm:** Se recomienda la última versión LTS. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).
*   **Angular CLI:** Instálalo globalmente si no lo tienes:
    ```bash
    npm install -g @angular/cli
    ```
*   **API de Backend en ejecución:** Esta aplicación necesita conectarse a un servidor de backend. Asegúrate de que el servidor esté corriendo en `http://127.0.0.1:8000`.

## 2. Instalación

Sigue estos pasos para instalar las dependencias del proyecto:

1.  Clona o descarga este repositorio en tu máquina local.
2.  Abre una terminal en la carpeta raíz del proyecto.
3.  Ejecuta el siguiente comando para instalar todos los paquetes necesarios:

    ```bash
    npm install
    ```

## 3. Ejecución (Servidor de Desarrollo)

Una vez instaladas las dependencias, puedes iniciar el servidor de desarrollo de Angular:

```bash
ng serve
```

o si prefieres usar el script de `package.json`:

```bash
npm start
```

Abre tu navegador y ve a `http://localhost:4200/`. La aplicación se recargará automáticamente si realizas cambios en los archivos fuente.

## 4. Estructura del Proyecto

Aquí están los archivos y carpetas más importantes para entender y modificar el proyecto:

```
FastRelacional/
├── src/
│   ├── app/
│   │   ├── interfaces/
│   │   │   ├── pais.ts       # Define la estructura del objeto 'País'
│   │   │   └── persona.ts    # Define la estructura del objeto 'Persona'
│   │   ├── services/
│   │   │   ├── pais.service.ts    # Lógica para comunicarse con la API de países
│   │   │   └── persona.service.ts # Lógica para comunicarse con la API de personas
│   │   ├── app.ts            # Lógica principal del componente raíz
│   │   ├── app.html          # Estructura HTML del componente raíz
│   │   └── app.scss          # Estilos para el componente raíz
│   ├── index.html            # Archivo HTML principal
│   └── main.ts               # Punto de entrada de la aplicación
├── angular.json              # Configuración del proyecto Angular
└── package.json              # Dependencias y scripts del proyecto
```

## 5. Modelos de Datos (Interfaces)

Las interfaces definen la forma de los objetos que la aplicación maneja.

*   `src/app/interfaces/pais.ts`:
    ```typescript
    export interface Pais {
        id: number;
        nombre: string;
        personas: any[];
    }
    ```
*   `src/app/interfaces/persona.ts`:
    ```typescript
    export interface Persona {
        cedula: string;
        nombre: string;
        direccion?: string;
        pais_id?: number;
        pais?: Pais;
    }
    ```

## 6. Guía para Modificaciones

Esta sección explica qué hacer si necesitas cambiar partes clave de la aplicación.

### ¿Qué pasa si cambio un objeto (interfaz)?

Si modificas una interfaz en `src/app/interfaces/`, por ejemplo, añadiendo un nuevo campo a `Persona`:

```typescript
// src/app/interfaces/persona.ts
export interface Persona {
    cedula: string;
    nombre: string;
    // Nuevo campo
    email?: string; // <--- CAMBIO
    direccion?: string;
    pais_id?: number;
    pais?: Pais;
}
```

**Pasos a seguir:**

1.  **Actualiza el Backend:** Lo más importante es que tu API de backend debe ser capaz de entender y (si es necesario) almacenar este nuevo campo. Asegúrate de que el modelo correspondiente en el backend (`Persona` en la base de datos y la API) también se actualice.
2.  **Actualiza el Componente (`app.ts`):** Si quieres usar este nuevo campo, actualiza la lógica en los componentes que lo utilizan. Por ejemplo, al crear una nueva persona:
    ```typescript
    // src/app/app.ts
    this.newPersona = {
      cedula: '',
      nombre: '',
      email: '', // <--- AÑADIR
      direccion: '',
      pais_id: undefined
    };
    ```
3.  **Actualiza la Plantilla HTML (`app.html`):** Añade los campos necesarios en tu formulario para que el usuario pueda introducir el nuevo dato.
    ```html
    <!-- src/app/app.html -->
    <input [(ngModel)]="newPersona.email" placeholder="Email">
    ```

### ¿Qué pasa si cambio un servicio?

Los servicios en `src/app/services/` manejan la comunicación con la API.

*   **Si cambia una URL de la API:** Simplemente actualiza la URL en el servicio correspondiente. Por ejemplo, si `/personas/` cambia a `/api/v2/personas/`, modifica `persona.service.ts`:
    ```typescript
    // src/app/services/persona.service.ts
    private apiUrl = 'http://127.0.0.1:8000'; // O la base de tu API

    getPersonas(): Observable<Persona[]> {
      // return this.http.get<Persona[]>(`${this.apiUrl}/personas/`); // Antiguo
      return this.http.get<Persona[]>(`${this.apiUrl}/api/v2/personas/`); // <--- CAMBIO
    }
    ```
*   **Si un método de la API cambia (ej: de POST a PUT):** Actualiza el método de `HttpClient` que usas (ej: de `http.post` a `http.put`).

### Resumen del Flujo de Trabajo para Cambios

1.  **Identifica el cambio:** ¿Es en los datos (interfaz), en la comunicación (servicio) o en la vista (componente/HTML)?
2.  **Realiza el cambio en el backend primero:** Si el cambio afecta a los datos o a la lógica de negocio, asegúrate de que la API esté lista para ello.
3.  **Actualiza la interfaz de Angular:** Modifica el archivo `.ts` en `src/app/interfaces/`.
4.  **Actualiza el servicio de Angular:** Si la URL o el método de la API cambió, modifica el archivo `.service.ts`.
5.  **Actualiza el componente y la plantilla:** Refleja los cambios en la lógica (`app.ts`) y en la vista (`app.html`).