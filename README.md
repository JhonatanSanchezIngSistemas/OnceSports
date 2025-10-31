# OnceSports 🏆

Una aplicación web de e-commerce para la venta de productos deportivos, desarrollada con Spring Boot, Thymeleaf y MySQL. Implementa patrones de diseño MVC, DAO y principios SOLID, con enfoque en TDD (Test-Driven Development).

## 📋 Tabla de Contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Contribución](#contribución)
- [Licencia](#licencia)

## ✨ Características

- **Catálogo de Productos**: Visualización de productos deportivos con imágenes y detalles.
- **Carrito de Compras**: Gestión completa del carrito con operaciones CRUD.
- **Sistema de Usuarios**: Registro, login y gestión de perfiles.
- **Panel de Administración**: Gestión de productos y usuarios (solo administradores).
- **Validaciones**: Validaciones personalizadas para formularios.
- **Seguridad**: Autenticación y autorización con Spring Security.
- **Responsive Design**: Interfaz adaptable a dispositivos móviles.
- **Pruebas Unitarias**: Cobertura con JUnit 5 y Mockito (TDD).

## 🏗️ Arquitectura

El proyecto sigue el patrón **MVC (Model-View-Controller)** con capas bien definidas:

### MVC (Model-View-Controller)
- **Model**: Entidades JPA (`Producto`, `Usuario`, `CarritoItem`) y Repositories.
- **View**: Templates Thymeleaf para la interfaz de usuario.
- **Controller**: Controladores REST que manejan las solicitudes HTTP.

### DAO (Data Access Object)
- **Repositories**: Interfaces que extienden `JpaRepository` para acceso a datos.
- **Patrón DAO**: Abstracción del acceso a datos, facilitando cambios en la persistencia.

### SOLID Principles
- **S (Single Responsibility)**: Cada clase tiene una única responsabilidad (e.g., `ProductoService` solo maneja productos).
- **O (Open/Closed)**: Clases abiertas a extensión pero cerradas a modificación (interfaces como `UsuarioService`).
- **L (Liskov Substitution)**: Implementaciones intercambiables (e.g., `UsuarioServiceImpl` por `UsuarioService`).
- **I (Interface Segregation)**: Interfaces específicas y pequeñas.
- **D (Dependency Inversion)**: Dependencias de abstracciones, no de concretos (inyección de dependencias).

### TDD (Test-Driven Development)
- Pruebas unitarias escritas antes del código de producción.
- Cobertura de casos de éxito y fallo.
- Uso de mocks para aislar dependencias.

## 🛠️ Tecnologías

### Backend
- **Java 21**
- **Spring Boot 3.x**
  - Spring Web
  - Spring Data JPA
  - Spring Security
  - Spring Validation
- **MySQL 8.0**
- **Maven** (Gestión de dependencias)

### Frontend
- **Thymeleaf** (Templates del lado servidor)
- **CSS3** (Estilos personalizados)
- **JavaScript** (Interactividad básica)
- **Bootstrap** (Framework CSS responsive)

### Testing
- **JUnit 5** (Framework de pruebas)
- **Mockito** (Mocks y stubs)
- **Spring Boot Test** (Pruebas de integración)

### DevOps
- **Git** (Control de versiones)
- **GitHub** (Repositorio remoto)
- **GitHub Actions** (CI/CD - futuro)

## 📦 Instalación

### Prerrequisitos
- Java 21 JDK
- Maven 3.8+
- MySQL 8.0+
- Git

### Pasos
1. **Clona el repositorio:**
   ```bash
   git clone https://github.com/JhonatanSanchezIngSistemas/OnceSports.git
   cd OnceSports
   ```

2. **Configura la base de datos:**
   - Crea una base de datos MySQL llamada `oncesports`.
   - Actualiza las credenciales en `src/main/resources/application.properties`.

3. **Instala dependencias:**
   ```bash
   mvn clean install
   ```

4. **Ejecuta la aplicación:**
   ```bash
   mvn spring-boot:run
   ```

5. **Accede a la aplicación:**
   - URL: http://localhost:8080

## ⚙️ Configuración

### application.properties
```properties
# Base de datos
spring.datasource.url=jdbc:mysql://localhost:3306/oncesports
spring.datasource.username=tu_usuario
spring.datasource.password=tu_password

# JPA
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# Seguridad
spring.security.user.name=admin
spring.security.user.password=admin123

# Servidor
server.port=8080
```

### Variables de Entorno
- `DB_URL`: URL de la base de datos
- `DB_USERNAME`: Usuario de la base de datos
- `DB_PASSWORD`: Contraseña de la base de datos

## 🚀 Uso

### Para Usuarios
1. Regístrate o inicia sesión.
2. Navega por el catálogo de productos.
3. Agrega productos al carrito.
4. Procede al checkout (funcionalidad futura).

### Para Administradores
1. Inicia sesión con credenciales de admin.
2. Accede al panel de administración (`/admin`).
3. Gestiona productos y usuarios.

## 🧪 Pruebas

### Ejecutar Pruebas Unitarias
```bash
mvn test
```

### Ejecutar Pruebas Específicas
```bash
mvn test -Dtest=UsuarioServiceImplTest
```

### Cobertura de Pruebas
- **UsuarioServiceImpl**: Pruebas de registro exitoso y fallo por email duplicado.
- **Cobertura Actual**: ~15% (expandiendo gradualmente).

### Estrategia TDD
1. Escribe la prueba primero (falla).
2. Implementa el código mínimo para pasar la prueba.
3. Refactoriza manteniendo las pruebas verdes.

## 📦 Despliegue

### Desarrollo
```bash
mvn spring-boot:run
```

### Producción
```bash
mvn clean package
java -jar target/OnceSports-0.0.1-SNAPSHOT.jar
```

### Docker (Futuro)
```dockerfile
FROM openjdk:21-jdk
COPY target/OnceSports-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

## 🤝 Contribución

1. Fork el proyecto.
2. Crea una rama feature (`git checkout -b feature/nueva-funcionalidad`).
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`).
4. Push a la rama (`git push origin feature/nueva-funcionalidad`).
5. Abre un Pull Request.

### Guías de Contribución
- Sigue los principios SOLID y TDD.
- Mantén la cobertura de pruebas > 80%.
- Usa commits convencionales.
- Actualiza la documentación.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

- **Autor**: Jhonatan Sánchez
- **Email**: jhonatan.sanchez@example.com
- **GitHub**: [@JhonatanSanchezIngSistemas](https://github.com/JhonatanSanchezIngSistemas)

## 🙏 Agradecimientos

- Spring Boot por el framework robusto.
- Comunidad de Java por las mejores prácticas.
- Inspiración en proyectos open-source.

---

**Versión Actual**: v1.45
**Última Actualización**: Octubre 2024

⭐ Si te gusta el proyecto, ¡dale una estrella en GitHub!

## 🧪 Calidad y Pruebas (TDD)

Este proyecto está adoptando un enfoque de Desarrollo Guiado por Pruebas (TDD) para asegurar la calidad y mantenibilidad del código.

-   **Stack de Pruebas:** Utilizamos `JUnit 5` y `Mockito` (incluidos en `spring-boot-starter-test`).
-   **Cobertura Actual:**
    -   `UsuarioService`: Pruebas unitarias para registro de usuarios (casos de éxito y fallo por duplicados).
