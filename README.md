# RutaSur Fleet & Service

## Evaluación Sumativa N.º 4 - Programación Back-End

**Estudiante:** Constanza Castillo  
**Carrera:** Ingeniería en Informática  
**Institución:** INACAP  
**Docente:** Cristofher Rojas  
**Año:** 2026

---

## 1. Descripción del proyecto

RutaSur Fleet & Service es una aplicación web desarrollada para administrar la información de un taller automotriz mediante una API RESTful, utilizando Django y Django REST Framework, con conexión a una base de datos MySQL.

El sistema permite registrar, consultar, modificar y eliminar información relacionada con clientes, vehículos, categorías de servicio y órdenes de trabajo.

La comunicación con la API se realiza mediante solicitudes HTTP y respuestas en formato JSON, incorporando validaciones para mantener la integridad de los datos.

Adicionalmente, se desarrolló una interfaz gráfica utilizando Bootstrap y DataTables para facilitar la administración de los registros y demostrar el consumo de la API.

La aplicación incorpora un sistema de inicio y cierre de sesión mediante la autenticación integrada de Django, permitiendo controlar el acceso a la interfaz web.

## 2. Objetivo general

Desarrollar una API RESTful que permita gestionar los procesos de un taller automotriz, utilizando una base de datos relacional, operaciones CRUD, relaciones entre modelos y validaciones de datos mediante Django REST Framework.

## 3. Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Python 3.11 | Lenguaje de programación |
| Django 5.2.20 | Desarrollo del backend |
| Django REST Framework 3.18.3 | Creación de la API RESTful |
| MySQL | Base de datos relacional |
| MySQL Workbench | Administración de la base de datos |
| PyMySQL | Conexión entre Django y MySQL |
| python-dotenv | Administración de variables de entorno |
| HTML5 | Estructura de la interfaz |
| CSS3 | Diseño visual |
| JavaScript | Consumo de la API |
| Bootstrap 5 | Diseño adaptable y componentes |
| Bootstrap Icons | Iconografía |
| DataTables | Búsqueda y paginación de registros |
| jQuery | Integración con DataTables |
| Thunder Client | Pruebas de solicitudes HTTP |
| Visual Studio Code | Entorno de desarrollo |

## 4. Estructura del proyecto

El proyecto principal se denomina rutaSurAPI y cuenta con una aplicación llamada taller, encargada de administrar los recursos del sistema.

| Archivo o carpeta | Descripción |
|---|---|
| rutaSurAPI/settings.py | Configuración general y conexión con MySQL |
| rutaSurAPI/urls.py | Definición de las rutas |
| taller/models.py | Definición de los modelos y relaciones |
| taller/serializers.py | Serialización y validación de datos |
| taller/views.py | Implementación de las operaciones CRUD |
| taller/migrations/ | Migraciones de la base de datos |
| taller/templates/inicio.html | Interfaz principal |
| taller/templates/login.html | Interfaz de inicio de sesión |
| taller/static/css/estilos.css | Estilos personalizados |
| taller/static/js/funciones.js | Consumo de la API mediante JavaScript |
| taller/static/img/portada.png | Imagen de portada |
| manage.py | Administración del proyecto Django |
| requirements.txt | Dependencias del proyecto |
| .env.example | Plantilla de variables de entorno |
| .gitignore | Exclusión de archivos privados e innecesarios |
| rutasur.sql | Respaldo de la estructura y datos de prueba |
| RutaSur_API_ThunderClient.json | Colección de pruebas HTTP |
| DESARROLLO_IA.md | Registro del uso de inteligencia artificial |
| README.md | Documentación general del proyecto |

## 5. Instalación y configuración

### 5.1. Requisitos previos

- Python 3.11.
- MySQL Server.
- MySQL Workbench.
- Visual Studio Code.
- Extensión Thunder Client.
- Navegador web.
- Conexión a Internet para cargar las librerías externas de la interfaz.

### 5.2. Abrir el proyecto

Descargar o clonar el repositorio y abrir la carpeta principal del proyecto en Visual Studio Code.

Abrir una terminal CMD dentro de la carpeta que contiene el archivo manage.py.

### 5.3. Crear el entorno virtual

```cmd
python -m venv venv
```

Activar el entorno virtual en Windows.

```cmd
venv\Scripts\activate
```

### 5.4. Instalar las dependencias

```cmd
python -m pip install -r requirements.txt
```

Este comando instalará las dependencias utilizadas durante el desarrollo del proyecto.

### 5.5. Configurar las variables de entorno

En una instalación nueva, crear una copia del archivo `.env.example` con el nombre `.env`.

```cmd
copy .env.example .env
```

Configurar los valores correspondientes a la conexión local.

```env
SECRET_KEY=
DEBUG=True

DB_NAME=rutasur
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
DB_PORT=3306
```

Modificar DB_USER y DB_PASSWORD según las credenciales del servidor MySQL.

Para generar y guardar una nueva clave secreta de Django, ejecutar una sola vez el siguiente comando.

```cmd
python -c "from dotenv import set_key; import secrets; set_key('.env', 'SECRET_KEY', secrets.token_hex(32))"
```

El archivo `.env` contiene información privada y debe mantenerse fuera del repositorio mediante `.gitignore`.

### 5.6. Configurar la base de datos

Desde MySQL Workbench ejecutar el siguiente código.

```sql
CREATE DATABASE IF NOT EXISTS rutasur
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE rutasur;
```

Para utilizar los registros de prueba incluidos en el proyecto, importar el archivo `rutasur.sql`.

1. Abrir MySQL Workbench.
2. Seleccionar Server.
3. Seleccionar Data Import.
4. Marcar Import from Self-Contained File.
5. Seleccionar el archivo rutasur.sql.
6. Seleccionar el esquema rutasur.
7. Presionar Start Import.
8. Verificar que la importación finalice correctamente.

La importación debe realizarse sobre una base de datos vacía.

Se recomienda utilizar el respaldo incluido para reproducir las pruebas de Thunder Client, debido a que algunas solicitudes utilizan registros existentes.

### 5.7. Aplicar las migraciones

```cmd
python manage.py migrate
```

Este comando permite aplicar las migraciones pendientes o crear las tablas en una instalación sin respaldo.

Las migraciones necesarias se encuentran incluidas dentro del proyecto.

### 5.8. Verificar la configuración

```cmd
python manage.py check --database default
```

Resultado esperado:

```text
System check identified no issues (0 silenced).
```

### 5.9. Crear el superusuario

Para crear una cuenta local con acceso a la interfaz web y al panel administrativo de Django, ejecutar el siguiente comando.

```cmd
python manage.py createsuperuser
```

Completar los datos solicitados por la terminal.

- Nombre de usuario.
- Correo electrónico (opcional).
- Contraseña.
- Confirmación de contraseña.

Una vez finalizado el proceso, aparecerá el siguiente mensaje.

```text
Superuser created successfully.
```

El respaldo SQL fue generado antes de crear el superusuario y no incluye cuentas de acceso ni sesiones almacenadas.

Cada persona deberá crear sus propias credenciales durante la instalación.

### 5.10. Ejecutar el servidor

```cmd
python manage.py runserver
```

Ingresar desde el navegador utilizando las siguientes direcciones.

| Funcionalidad | Dirección |
|---|---|
| Página principal | http://127.0.0.1:8000/ |
| Inicio de sesión | http://127.0.0.1:8000/login/ |
| Panel administrativo | http://127.0.0.1:8000/admin/ |
| API de clientes | http://127.0.0.1:8000/api/clientes/ |

Mantener el servidor en ejecución durante las pruebas.

Para detener el servidor utilizar Ctrl + C.

## 6. Modelos de la base de datos

### Cliente

Permite almacenar los datos de los propietarios de los vehículos.

- ID.
- RUT.
- Nombre.
- Correo electrónico.
- Teléfono.

### CategoriaServicio

Permite administrar los servicios disponibles en el taller.

- ID.
- Nombre.
- Descripción.
- Estado activo o inactivo.

### Vehiculo

Permite registrar los vehículos y asociarlos con sus respectivos propietarios.

- ID.
- Patente.
- Marca.
- Modelo.
- Año.
- Propietario.

### OrdenTrabajo

Permite administrar las órdenes de servicio realizadas por el taller.

- ID.
- Folio.
- Vehículo.
- Categoría.
- Diagnóstico.
- Costo total.
- Estado.
- Fecha de creación.

## 7. Relaciones entre los modelos

| Modelo | Clave foránea | Modelo relacionado | Comportamiento |
|---|---|---|---|
| Vehiculo | propietario | Cliente | CASCADE |
| OrdenTrabajo | vehiculo | Vehiculo | PROTECT |
| OrdenTrabajo | categoria | CategoriaServicio | PROTECT |

Un cliente puede tener varios vehículos registrados.

Cada vehículo pertenece a un cliente y puede tener diferentes órdenes de trabajo.

Cada categoría de servicio puede estar asociada a múltiples órdenes.

### CASCADE

Al eliminar un cliente, Django intenta eliminar automáticamente los vehículos asociados a dicho cliente.

### PROTECT

Impide eliminar vehículos o categorías de servicio que tengan órdenes de trabajo asociadas.

Esta restricción también puede impedir la eliminación de un cliente cuando alguno de sus vehículos posee órdenes de trabajo.

## 8. Endpoints de la API

La dirección base de la aplicación es:

```text
http://127.0.0.1:8000
```

### Clientes

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/clientes/ | Listar clientes |
| GET | /api/clientes/1/ | Consultar cliente por ID |
| POST | /api/clientes/ | Registrar cliente |
| PUT | /api/clientes/1/ | Actualizar cliente |
| PATCH | /api/clientes/1/ | Actualizar parcialmente |
| DELETE | /api/clientes/1/ | Eliminar cliente |

### Categorías de servicio

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/categorias/ | Listar categorías |
| GET | /api/categorias/1/ | Consultar categoría por ID |
| POST | /api/categorias/ | Registrar categoría |
| PUT | /api/categorias/1/ | Actualizar categoría |
| PATCH | /api/categorias/1/ | Actualizar parcialmente |
| DELETE | /api/categorias/1/ | Eliminar categoría |
| GET | /api/categorias/?activa=true | Consultar categorías activas |
| GET | /api/categorias/?activa=false | Consultar categorías inactivas |

### Vehículos

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/vehiculos/ | Listar vehículos |
| GET | /api/vehiculos/1/ | Consultar vehículo por ID |
| POST | /api/vehiculos/ | Registrar vehículo |
| PUT | /api/vehiculos/1/ | Actualizar vehículo |
| PATCH | /api/vehiculos/1/ | Actualizar parcialmente |
| DELETE | /api/vehiculos/1/ | Eliminar vehículo |

### Órdenes de trabajo

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/ordenes/ | Listar órdenes |
| GET | /api/ordenes/1/ | Consultar orden por ID |
| POST | /api/ordenes/ | Registrar orden |
| PUT | /api/ordenes/1/ | Actualizar orden |
| PATCH | /api/ordenes/1/ | Actualizar parcialmente |
| DELETE | /api/ordenes/1/ | Eliminar orden |

Los identificadores utilizados en las rutas son ejemplos y deben reemplazarse por el ID del registro correspondiente.

Para las pruebas de modificación y eliminación se recomienda utilizar registros temporales.

## 9. Ejemplos de solicitudes JSON

Las solicitudes que envían datos deben utilizar el siguiente encabezado.

```text
Content-Type: application/json
```

### 9.1. Registrar un cliente

Método POST

```text
http://127.0.0.1:8000/api/clientes/
```

```json
{
    "rut": "33333333-3",
    "nombre": "Carlos González",
    "correo": "carlos@example.com",
    "telefono": "+56955550104"
}
```

### 9.2. Registrar una categoría

Método POST

```text
http://127.0.0.1:8000/api/categorias/
```

```json
{
    "nombre": "Alineación y Balanceo",
    "descripcion": "Servicio de alineación y balanceo de ruedas.",
    "activa": true
}
```

### 9.3. Registrar un vehículo

Método POST

```text
http://127.0.0.1:8000/api/vehiculos/
```

```json
{
    "patente": "abcd45",
    "marca": "Chevrolet",
    "modelo": "Spark",
    "anio": 2023,
    "propietario": 2
}
```

### 9.4. Registrar una orden de trabajo

Método POST

```text
http://127.0.0.1:8000/api/ordenes/
```

```json
{
    "folio": "OT-007",
    "vehiculo": 1,
    "categoria": 1,
    "diagnostico": "Revisión general del motor y cambio de aceite.",
    "costo_total": 75000,
    "estado": "INGRESADA"
}
```

### 9.5. Actualizar un cliente

Método PUT

Reemplazar {id} por el identificador del cliente temporal creado anteriormente.

```text
http://127.0.0.1:8000/api/clientes/{id}/
```

```json
{
    "rut": "33333333-3",
    "nombre": "Carlos González Muñoz",
    "correo": "carlos@example.com",
    "telefono": "+56987654322"
}
```

### 9.6. Actualizar parcialmente un cliente

Método PATCH

```text
http://127.0.0.1:8000/api/clientes/{id}/
```

```json
{
    "telefono": "+56955550999"
}
```

### 9.7. Eliminar un cliente temporal

Método DELETE

```text
http://127.0.0.1:8000/api/clientes/{id}/
```

Respuesta esperada:

```json
{
    "mensaje": "Cliente eliminado correctamente"
}
```

Los ejemplos utilizan los mismos datos temporales de la colección de Thunder Client. Si se ejecutan manualmente, se deben eliminar los registros temporales antes de ejecutar la colección completa para evitar errores por duplicidad.

## 10. Validaciones implementadas

Las validaciones se encuentran principalmente en el archivo `serializers.py`, utilizando validaciones de campo y de objeto.

### Clientes

- Validación del formato del RUT.
- Normalización del RUT antes de almacenarlo.
- Restricción de RUT duplicado.
- Restricción de correo electrónico duplicado.
- Validación del formato del correo electrónico.

### Categorías de servicio

- Nombre único.
- Estado activo por defecto.
- Posibilidad de activar y desactivar categorías.
- Filtrado de categorías según su estado.

### Vehículos

- Patente única.
- Conversión automática de la patente a mayúsculas.
- Patente de entre 6 y 10 caracteres alfanuméricos.
- Año comprendido entre 1960 y 2027.
- Asociación con un propietario registrado.

### Órdenes de trabajo

- Folio único.
- Costo total estrictamente mayor a cero.
- Restricción de categorías inactivas.
- Diagnóstico mínimo de 15 caracteres para finalizar una orden.
- Fecha de creación automática.
- Asociación con vehículos y categorías existentes.

## 11. Estados de las órdenes de trabajo

| Estado | Descripción |
|---|---|
| INGRESADA | Orden registrada en el sistema |
| EN_REPARACION | Vehículo en proceso de reparación |
| FINALIZADA | Servicio terminado |

## 12. Códigos de respuesta HTTP

| Código | Descripción |
|---|---|
| 200 OK | Consulta, actualización o eliminación exitosa |
| 201 Created | Registro creado correctamente |
| 400 Bad Request | Datos incorrectos o incumplimiento de validaciones |
| 404 Not Found | Registro inexistente |

## 13. Pruebas con Thunder Client

### 13.1. Colección de pruebas automatizadas

Para comprobar el funcionamiento de la API RESTful se desarrolló una colección de solicitudes HTTP mediante Thunder Client.

El archivo correspondiente es:

```text
RutaSur_API_ThunderClient.json
```

La colección se encuentra organizada en cinco carpetas.

| Carpeta | Cantidad de solicitudes |
|---|---:|
| 01 - Clientes | 6 |
| 02 - Vehículos | 6 |
| 03 - Categorías | 8 |
| 04 - Órdenes de trabajo | 6 |
| 05 - Validaciones | 8 |
| **Total** | **34** |

Las solicitudes permiten comprobar las operaciones CRUD, las actualizaciones parciales, los filtros de categorías y las validaciones implementadas en el backend.

### 13.2. Importación de la colección

1. Abrir Visual Studio Code.
2. Instalar la extensión Thunder Client.
3. Seleccionar la pestaña Collections.
4. Abrir el menú de opciones.
5. Seleccionar Import.
6. Seleccionar el archivo RutaSur_API_ThunderClient.json.
7. Verificar que aparezcan las cinco carpetas de la colección.

### 13.3. Configuración del entorno

1. Abrir la pestaña Env de Thunder Client.
2. Crear un nuevo entorno llamado RutaSur.
3. Activar el entorno.
4. Mantener desmarcada la opción Link to .env file.

El entorno de Thunder Client se utiliza exclusivamente para almacenar los identificadores de las pruebas.

Las credenciales de MySQL y la clave secreta de Django permanecen independientes de este entorno.

### 13.4. Variables dinámicas

La colección utiliza variables de entorno para almacenar automáticamente los identificadores generados durante la creación de registros.

| Variable | Descripción |
|---|---|
| `{{cliente_id}}` | Identificador del cliente creado |
| `{{vehiculo_id}}` | Identificador del vehículo creado |
| `{{categoria_id}}` | Identificador de la categoría creada |
| `{{orden_id}}` | Identificador de la orden creada |

Estas variables se configuran mediante la opción Set Env Variable dentro de la pestaña Tests.

| Campo | Acción | Variable |
|---|---|---|
| json.id | setTo | `{{cliente_id}}` |
| json.id | setTo | `{{vehiculo_id}}` |
| json.id | setTo | `{{categoria_id}}` |
| json.id | setTo | `{{orden_id}}` |

Cada solicitud POST de creación almacena el identificador correspondiente para utilizarlo posteriormente en las operaciones PUT, PATCH y DELETE.

Ejemplo de una solicitud que utiliza una variable dinámica:

```text
http://127.0.0.1:8000/api/clientes/{{cliente_id}}/
```

Este procedimiento permite repetir las pruebas sin depender de identificadores fijos para los registros temporales.

### 13.5. Ejecución de la colección

Antes de ejecutar las pruebas, comprobar que MySQL y el servidor de Django se encuentren activos y que los datos iniciales estén disponibles.

1. Abrir Thunder Client.
2. Verificar que el entorno RutaSur esté activo.
3. Seleccionar la colección RutaSur API - Evaluacion 4.
4. Abrir el menú de opciones.
5. Seleccionar Run All.
6. Configurar los parámetros de ejecución.
7. Presionar Run.
8. Revisar los resultados obtenidos.

Configuración recomendada:

| Parámetro | Valor |
|---|---|
| Run Type | Sequential |
| Iterations | 1 |
| Delay (ms) | 0 |
| Stop on Fail | Activado |

La ejecución secuencial permite crear los registros antes de modificarlos y eliminarlos.

Si una solicitud de creación falla, se debe revisar la respuesta antes de continuar, debido a que una variable podría conservar un identificador de una ejecución anterior.

### 13.6. Pruebas de validación

Se incorporaron ocho solicitudes destinadas a comprobar el comportamiento de la API frente a datos incorrectos y registros inexistentes.

| N.º | Prueba | Código esperado |
|---|---|---:|
| 01 | RUT inválido | 400 |
| 02 | RUT y correo duplicados | 400 |
| 03 | Año de vehículo inválido | 400 |
| 04 | Patente inválida | 400 |
| 05 | Categoría inactiva | 400 |
| 06 | Costo total inválido | 400 |
| 07 | Diagnóstico insuficiente | 400 |
| 08 | ID inexistente | 404 |

### 13.7. Ejemplos de respuestas de validación

#### Categoría de servicio inactiva

Al intentar registrar una orden con una categoría inactiva, se espera una respuesta HTTP 400.

```json
{
    "categoria": [
        "No se puede utilizar una categoría inactiva."
    ]
}
```

#### Costo total incorrecto

```json
{
    "costo_total": [
        "El costo total debe ser mayor a cero."
    ]
}
```

#### Diagnóstico insuficiente

```json
{
    "diagnostico": [
        "El diagnóstico debe tener al menos 15 caracteres para finalizar la orden."
    ]
}
```

#### Registro inexistente

Método GET

```text
http://127.0.0.1:8000/api/clientes/999/
```

Respuesta HTTP 404:

```json
{
    "detail": "No encontrado."
}
```

### 13.8. Resultados esperados

Cada solicitud incorpora una comprobación automática del código de respuesta HTTP mediante la opción ResponseCode de Thunder Client.

| Código HTTP esperado | Cantidad de solicitudes |
|---|---:|
| 200 OK | 22 |
| 201 Created | 4 |
| 400 Bad Request | 7 |
| 404 Not Found | 1 |
| **Total** | **34** |

Las respuestas 400 y 404 forman parte de las pruebas de validación y se consideran exitosas cuando coinciden con el código esperado.

El resultado esperado de la ejecución completa es de 34 comprobaciones aprobadas.

## 14. Datos de prueba

El respaldo de la base de datos contiene 16 registros correspondientes a las cuatro entidades principales del sistema.

| Tabla | Cantidad |
|---|---:|
| Clientes | 3 |
| Categorías de servicio | 3 |
| Vehículos | 4 |
| Órdenes de trabajo | 6 |
| **Total** | **16** |

Las categorías se encuentran distribuidas en dos activas y una inactiva.

Las órdenes de trabajo se encuentran distribuidas en dos ingresadas, dos en reparación y dos finalizadas.

Las consultas individuales de la colección utilizan registros existentes con ID 1. La prueba de categoría inactiva utiliza la categoría con ID 3.

### 14.1. Verificación de registros

Para comprobar la cantidad de registros almacenados, ejecutar la siguiente consulta desde MySQL Workbench.

```sql
USE rutasur;

SELECT
    (SELECT COUNT(*) FROM taller_cliente) AS Clientes,
    (SELECT COUNT(*) FROM taller_categoriaservicio) AS Categorias,
    (SELECT COUNT(*) FROM taller_vehiculo) AS Vehiculos,
    (SELECT COUNT(*) FROM taller_ordentrabajo) AS Ordenes;
```

Resultado esperado:

| Clientes | Categorías | Vehículos | Órdenes |
|---|---|---|---|
| 3 | 3 | 4 | 6 |

Después de ejecutar correctamente la colección completa, los registros temporales deben haber sido eliminados y las cantidades iniciales deben mantenerse.

## 15. Interfaz gráfica

Se desarrolló una interfaz gráfica complementaria que permite consumir los endpoints de la API mediante JavaScript y la función fetch.

Las principales funcionalidades son:

- Inicio de sesión mediante la autenticación integrada de Django.
- Visualización del nombre del usuario autenticado.
- Panel con estadísticas obtenidas desde la base de datos.
- Visualización de clientes, vehículos, categorías y órdenes.
- Registro de información mediante formularios.
- Modificación de registros.
- Eliminación mediante ventanas de confirmación.
- Visualización de mensajes de validación del backend.
- Búsqueda y paginación mediante DataTables.
- Diseño adaptable mediante Bootstrap.
- Cierre de sesión mediante una solicitud HTTP POST.
- Protección de la página principal mediante login_required.
- Protección CSRF en los formularios.
- Redirección automática al inicio de sesión para usuarios no autenticados.

### 15.1. Inicio de sesión

El usuario debe ingresar las credenciales creadas durante la instalación del proyecto.

Una vez autenticado, tendrá acceso a la página principal del sistema.

En caso de ingresar credenciales incorrectas, la interfaz mostrará un mensaje de error.

### 15.2. Cierre de sesión

El sistema incorpora un botón de cierre de sesión en la barra de navegación.

Al seleccionarlo, se finaliza la sesión del usuario y se realiza una redirección a la pantalla de inicio de sesión.

## 16. Seguridad y configuración

El proyecto utiliza variables de entorno para administrar la configuración de acceso a MySQL y la clave secreta de Django.

Se incluye el archivo `.env.example` como referencia para la instalación.

El archivo `.env` debe mantenerse fuera del repositorio para evitar la exposición de credenciales.

La aplicación está configurada para un entorno académico de desarrollo local.

La interfaz gráfica incorpora el sistema de autenticación de Django, permitiendo el inicio y cierre de sesión, junto con la protección de la página principal mediante el decorador `login_required`.

También se utiliza el decorador `never_cache` para evitar el almacenamiento en caché de la página principal protegida.

Los formularios incorporan el token CSRF de Django.

Los endpoints de la API REST permiten operaciones sin autenticación para facilitar las pruebas mediante Thunder Client, considerando las aclaraciones realizadas por el docente respecto al uso de JWT.

Antes de un despliegue en producción sería necesario implementar las siguientes medidas:

- Autenticación en los endpoints de la API.
- Permisos de acceso según los usuarios.
- Desactivación del modo DEBUG.
- Configuración de los dominios permitidos.
- Protección de las credenciales.
- Configuración de HTTPS.

## 17. Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizó inteligencia artificial como herramienta de apoyo en diferentes etapas.

- Organización de la estructura del proyecto.
- revisión de código.
- Configuración de la conexión con MySQL.
- Resolución de errores de programación.
- Implementación de validaciones.
- Diseño de la interfaz gráfica.
- Implementación del inicio y cierre de sesión.
- Configuración de variables de entorno.
- Preparación de pruebas mediante Thunder Client.
- Elaboración y revisión de la documentación.

Las funcionalidades fueron implementadas y revisadas mediante pruebas realizadas durante el desarrollo del proyecto.

El detalle de la utilización de inteligencia artificial se encuentra disponible en el archivo `DESARROLLO_IA.md`.

## 18. Referencias

- [Django](https://www.djangoproject.com/)
- [Documentación de Django 5.2](https://docs.djangoproject.com/es/5.2/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [MySQL](https://dev.mysql.com/doc/)
- [Bootstrap](https://getbootstrap.com/)
- [DataTables](https://datatables.net/)
- [Thunder Client](https://www.thunderclient.com/)
- Material de clases proporcionado por el docente.