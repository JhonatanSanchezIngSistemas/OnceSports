# Guía de Ejecución - OnceSports (React + Spring Boot)

Se ha completado la migración a una arquitectura moderna con Frontend separado (React) y Backend API (Spring Boot).

## Requisitos

- Java 21 (Backend)
- Node.js (Frontend)
- MySQL (Base de datos)

## Instrucciones de Ejecución

### 1. Iniciar el Backend (Spring Boot)

El backend corre en el puerto `8080`.

Desde la terminal en la carpeta raíz `OnceSports`:

```bash
mvn spring-boot:run
```

### 2. Iniciar el Frontend (React)

El frontend corre en el puerto `5173`.

Desde una **nueva terminal**, entra a la carpeta `frontend`:

```bash
cd frontend
npm install  # Solo la primera vez
npm run dev
```

### 3. Acceder a la Aplicación

Abre tu navegador en:
[http://localhost:5173](http://localhost:5173)

## Credenciales de Prueba

- **Admin**: (El usuario que tenga rol ADMIN en tu BD)
- **Usuario**: (Cualquier usuario registrado)

## Notas Importantes

- El backend ahora es una **API REST**. No intentes acceder a `localhost:8080` directamente desde el navegador para ver la web, verás JSON o errores 404.
- El frontend maneja la autenticación con **JWT** real.
- El carrito se sincroniza con la base de datos.
