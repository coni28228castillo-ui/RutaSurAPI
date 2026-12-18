# Registro del uso de Inteligencia Artificial

## Proyecto RutaSur Fleet & Service

**Estudiante:** Constanza Castillo  
**Carrera:** Ingeniería en Informática  
**Asignatura:** Programación Back-End  
**Institución:** INACAP  
**Docente:** Cristofher Rojas  
**Evaluación:** Evaluación Sumativa N.º 4  
**Año:** 2026

---

## 1. Introducción

Durante el desarrollo del proyecto RutaSur Fleet & Service utilicé
inteligencia artificial como herramienta de apoyo para comprender
los requerimientos de la evaluación, resolver
errores y comprobar el funcionamiento de la aplicación.

Para orientar las respuestas de la inteligencia artificial, utilice 
material relacionado con los contenidos trabajados en clases.

El objetivo fue desarrollar una API RESTful utilizando Django,
Django REST Framework y MySQL, manteniendo una estructura similar
a los ejemplos presentados por el profesor.

## 2. Herramienta utilizada

La herramienta de inteligencia artificial utilizada fue ChatGPT,
desarrollada por OpenAI.

Durante el desarrollo se utilizó para:

- Interpretar los requerimientos de la evaluación.
- Organizar las etapas del proyecto.
- revisar código.
- Comprender el funcionamiento de Django REST Framework.
- Resolver errores de configuración.
- Implementar validaciones.
- Preparar datos de prueba.
- Generar una imagen de portada.

## 3. Aplicación de inteligencia artificial durante el desarrollo

### 3.1. Configuración del proyecto

Solicité orientación para crear el proyecto Django desde cero,
configurar el entorno virtual e instalar las dependencias
necesarias para el funcionamiento de la aplicación.

Se trabajó con el proyecto rutaSurAPI y la aplicación taller,
respetando los nombres solicitados en la evaluación.

### 3.2. Creación de modelos

La inteligencia artificial me ayudó a generar la estructura de
los modelos y comprender las relaciones entre las tablas.

Los modelos desarrollados fueron:

- Cliente.
- CategoriaServicio.
- Vehiculo.
- OrdenTrabajo.

Se revisó el funcionamiento de las claves foráneas mediante
ForeignKey, además de las restricciones CASCADE y PROTECT.

Posteriormente, ejecuté las migraciones y comprobé la creación
de las tablas mediante MySQL Workbench.

### 3.3. Implementación de serializers

Utilicé inteligencia artificial para generar y comprender las
validaciones necesarias dentro del archivo serializers.py.

Se implementaron validaciones individuales de campos y
validaciones que consideran varios campos de un mismo registro.

Entre las validaciones desarrolladas se encuentran:

- Validación y normalización del formato del RUT.
- Restricción de correos electrónicos duplicados.
- Conversión de patentes a mayúsculas.
- Validación del largo y formato de la patente.
- Validación del año del vehículo entre 1960 y 2027.
- Restricción de costos iguales o inferiores a cero.
- Restricción de categorías inactivas.
- Validación del diagnóstico mínimo de 15 caracteres
  para finalizar una orden en la evaluacion.

### 3.4. Desarrollo de las vistas y endpoints

Tomando como referencia los ejemplos de gestión de empleados
entregados por el docente, solicité apoyo para adaptar el código
a los requerimientos del taller automotriz.

Se utilizaron clases APIView para implementar las operaciones
CRUD correspondientes a cada modelo.

Los métodos utilizados fueron:

| Método | Función |
|---|---|
| GET | Consultar registros |
| POST | Crear registros |
| PUT | Actualizar registros completos |
| PATCH | Actualizar campos específicos |
| DELETE | Eliminar registros |

También se configuraron las rutas correspondientes en urls.py,
respetando los nombres establecidos en la guía de evaluación.

### 3.5. Desarrollo de la interfaz gráfica

Solicité apoyo para desarrollar una interfaz gráfica relacionada
con la temática de un taller automotriz.

La inteligencia artificial generó propuestas de diseño y código
para los archivos HTML, CSS y JavaScript, además de diferentes
alternativas para la imagen de portada.

Se utilizaron las siguientes tecnologías:

- HTML5.
- CSS3.
- JavaScript.
- Bootstrap 5.
- Bootstrap Icons.
- DataTables.
- jQuery.

La interfaz permite consumir los endpoints de la API mediante
la función fetch de JavaScript.

Se incorporaron tarjetas estadísticas, tablas, buscadores,
paginación, formularios y ventanas de confirmación para
facilitar la administración de los registros.

### 3.6. Pruebas con Thunder Client

Solicité a ChatGPT que me explicara paso a paso cómo crear
la colección de pruebas en Thunder Client. Configuré manualmente
34 solicitudes distribuidas en cinco carpetas.

| Carpeta | Solicitudes |
|---|---:|
| Clientes | 6 |
| Vehículos | 6 |
| Categorías de servicio | 8 |
| Órdenes de trabajo | 6 |
| Validaciones | 8 |

En la pestaña Tests configuré el código HTTP esperado para
cada solicitud. Aprendí que una respuesta 400 o 404 puede
indicar que la prueba fue exitosa cuando se envían datos
inválidos o se consulta un registro inexistente.

También configuré el entorno RutaSur y utilicé la opción
Set Env Variable para guardar el valor de `json.id` después
de crear cada registro temporal. Las variables utilizadas
fueron `{{cliente_id}}`, `{{vehiculo_id}}`, `{{categoria_id}}`
y `{{orden_id}}`.

De esta forma, las solicitudes PUT, PATCH y DELETE utilizan
el identificador devuelto por la API en cada ejecución.

Finalmente, ejecuté la colección en modo secuencial, revisé
los resultados y exporté la colección en formato JSON.

### 3.7. Respaldo de la base de datos

Con la orientación de ChatGPT, utilicé la opción Data Export
de MySQL Workbench para exportar la estructura y los datos
de las 14 tablas de la base de datos rutasur en un solo
archivo llamado `rutasur.sql`.

Antes de crear el superusuario, comprobé mediante consultas
SQL que las tablas de usuarios y sesiones de Django estaban
vacías. Conservé ese respaldo para que cada persona pueda
crear sus propias credenciales al instalar el proyecto.

### 3.8. Inicio y cierre de sesión

Solicité apoyo para incorporar el inicio y cierre de sesión
mediante la autenticación de Django. ChatGPT me proporcionó
código para las vistas, las rutas y las plantillas HTML.

Creé un superusuario con `python manage.py createsuperuser`
y configuré las rutas de acceso y cierre de sesión mediante
`LoginView` y `LogoutView`. En la vista principal incorporé
los decoradores `login_required` y `never_cache`.

Comprobé que podía iniciar sesión y visualizar mi nombre de
usuario en la barra de navegación. También incorporé un botón
para cerrar sesión mediante una solicitud POST con protección
CSRF.

La autenticación se aplicó al panel web. Los endpoints de la
API permanecieron accesibles sin iniciar sesión para realizar
las pruebas locales con Thunder Client.

### 3.9. Actualización de la documentación

Compartí el contenido de mi archivo `README.md` con ChatGPT
y solicité una versión actualizada que incluyera la importación
del respaldo SQL, la creación del superusuario y la ejecución
de las 34 solicitudes con variables dinámicas.

## 4. Ejemplos de consultas realizadas

A continuación, se presentan ejemplos resumidos de las consultas
realizadas durante el desarrollo del proyecto.

| Consulta | Aplicación en el proyecto |
|---|---|
| ¿Cómo validar que una categoría se encuentre activa? | Validación de órdenes de trabajo. |
| ¿Cómo impedir que una orden tenga un costo igual a cero? | Validación del campo costo_total. |
| ¿Cómo comprobar las operaciones CRUD en Thunder Client? | Pruebas de los endpoints. |
| ¿Cómo proteger las credenciales de MySQL? | Configuración de variables de entorno. |
| ¿Cómo mostrar los registros de la API en una página web? | Implementación de JavaScript y DataTables. |
| ¿Cómo corregir los encabezados de las tablas? | Modificación de los estilos CSS. |

## 5. Identificación y solución de errores

Durante el desarrollo se presentaron diferentes inconvenientes
que fueron analizados con apoyo de inteligencia artificial.

### 5.1. Error de conexión con MySQL

Se presentó el error:

OperationalError: (1049, "Unknown database 'eva4 backend'")

El problema se produjo porque el nombre configurado en Django
no coincidía con el nombre real de la base de datos.

Para solucionarlo, ejecuté la consulta SHOW DATABASES en
MySQL Workbench y comprobé que la base de datos se llamaba
rutasur.

Posteriormente, corregí el nombre en settings.py y verifiqué
la conexión mediante el comando:

python manage.py check --database default

### 5.2. Error 404 en la página principal

Al ejecutar el servidor e ingresar a la dirección principal,
Django mostraba un error 404 porque solamente se encontraban
configuradas las rutas de la API.

Para solucionarlo, se incorporó una función llamada inicio
en views.py y se registró la ruta principal en urls.py.

### 5.3. Problemas de acceso a Thunder Client

Durante la configuración de Thunder Client se presentaron
dificultades para iniciar sesión en la extensión.

Con ayuda de la inteligencia artificial identifiqué que el
enlace de autenticación debía abrirse desde el mismo computador
donde se encontraba instalado Visual Studio Code.

Después de completar la autenticación, pude realizar las
pruebas correspondientes.

### 5.4. Problemas de visualización en DataTables

Durante las pruebas de la interfaz gráfica, los encabezados
de las tablas no se visualizaban correctamente.

Se solicitó apoyo para revisar los estilos CSS y se realizaron
modificaciones en los colores de fondo, el texto y la prioridad
de los estilos.

Posteriormente, comprobé que los encabezados se visualizaran
correctamente en las cuatro tablas del sistema.

### 5.5. Error al iniciar el servidor de Django

Al volver a abrir el proyecto apareció el mensaje
`ModuleNotFoundError: No module named 'dotenv'`.

Con ayuda de ChatGPT identifiqué que estaba ejecutando
el servidor sin activar el entorno virtual del proyecto.

Desde la carpeta que contiene `manage.py`, ejecuté los
siguientes comandos en CMD.

```cmd
venv\Scripts\activate
python manage.py runserver
```

Después de activar el entorno virtual pude iniciar el servidor.

## 6. Recomendaciones de seguridad

Durante el desarrollo se solicitaron recomendaciones para
mejorar la seguridad y organización del proyecto.

Se implementaron las siguientes medidas:

- Utilización de variables de entorno.
- Protección de las credenciales de MySQL.
- Almacenamiento de SECRET_KEY en el archivo .env.
- Creación de un archivo .env.example sin credenciales reales.
- Configuración del archivo .gitignore.
- Validaciones de datos desde el backend.
- Restricciones de integridad referencial.
- Control de registros duplicados.

La autenticación JWT quedó fuera del alcance de esta entrega
de acuerdo con las aclaraciones realizadas por el docente.

Como mejora futura, se podría implementar autenticación JWT
y permisos de acceso según los roles de los usuarios antes
de utilizar el sistema en un entorno de producción.

## 7. Verificación de los resultados

El código generado con apoyo de inteligencia artificial fue
incorporado al proyecto y probado de manera progresiva.

Para comprobar su funcionamiento utilicé Thunder Client,
MySQL Workbench y la interfaz gráfica desarrollada.

Se realizaron pruebas tanto con datos correctos como con
datos incorrectos para verificar las respuestas de la API.

| Prueba | Resultado |
|---|---|
| Registro de clientes | Correcto |
| Registro de vehículos | Correcto |
| Registro de categorías | Correcto |
| Registro de órdenes de trabajo | Correcto |
| Modificación de registros | Correcto |
| Eliminación de registros temporales | Correcto |
| Rechazo de categorías inactivas | Correcto |
| Rechazo de costos iguales a cero | Correcto |
| Rechazo de diagnósticos insuficientes | Correcto |
| Validación del formato de patentes | Correcto |
| Restricción de registros duplicados | Correcto |
| Consulta de identificadores inexistentes | Correcto |

Durante las pruebas se comprobaron los siguientes códigos
de respuesta HTTP:

- 200 OK.
- 201 Created.
- 400 Bad Request.
- 404 Not Found.

También se verificó mediante MySQL Workbench que la base de
datos mantuviera los 16 registros solicitados en la evaluación.

## 8. Participación personal en el desarrollo

Durante el desarrollo del proyecto participé en la creación
del entorno de trabajo, configuración de la base de datos,
implementación del código generado con apoyo de inteligencia
artificial y ejecución de las pruebas.

Revisé las respuestas obtenidas, comparé las propuestas con
los ejemplos entregados por el docente y solicité modificaciones
cuando fue necesario adaptar el código a los requerimientos
de la evaluación.

Además, seleccioné el diseño visual de la aplicación,
comprobé el funcionamiento de los formularios y verifiqué
los registros almacenados en MySQL.

La inteligencia artificial también fue utilizada como apoyo
para organizar y redactar la documentación técnica del proyecto.

## 9. Conclusión

El uso de inteligencia artificial durante el desarrollo de
RutaSur Fleet & Service permitió resolver dudas y dificultades
que se presentaron durante las distintas etapas del proyecto.

Mediante este trabajo pude reforzar los conocimientos sobre
Django REST Framework, conexión con bases de datos, relaciones
entre modelos, validaciones y operaciones CRUD.

También pude comprender cómo una interfaz gráfica puede
consumir una API RESTful mediante solicitudes HTTP y utilizar
las respuestas JSON para administrar información.
