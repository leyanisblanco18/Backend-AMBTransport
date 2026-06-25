# Propuesta del proyecto

Para solucionar el problema del mantenimiento y evasión de revisiones técnico-mecánicas, se desarrolla un software web que ayude a llevar un control de todos los buses usados para el medio de transporte público en el Área Metropolitana de Bucaramanga (AMB), regulando la programación de mantenimientos preventivos, correctivos y revisiones.

*¿Qué permitirá el software?*
- Registrar empresas para el transporte público.
- Registrar buses.
- Gestionar mantenimientos preventivos.
- Gestionar mantenimientos correctivos.
- Controlar la vigencia de la revisión técnico-mecánica.
- Generar alertas sobre mantenimientos o documentos próximos a vencer.
- Consultar el historial de intervenciones de cada bus.

## Metodología
***¿Cómo desarrollar este software?***
Para este proyecto en solitario, se implementará la metodología Kanban. Esta metodología ágil ayudará a desarrollar el software de manera incremental, dividiendo y agregando cada requerimiento en pequeñas partes.

### Tablero de Trabajo
El flujo de desarrollo se visualizará en un tablero digital dividido en cinco columnas en *GitHub Projects*.

- **Pendientes/Backlog:** lista general de requerimientos que se quieren implementar en el software con base a la información sobre el transporte público en el AMB.
- **Por hacer/Ready:** Tareas específicas seleccionadas para ser desarrolladas 
- **En curso/In progess:** La tarea está en proceso de codificación.
- **Pruebas/In review:** La funcionalidad programada está siendo sometida a pruebas para detectar errores, bugs o que cumpla con las reglas de negocio.
- **Completado/Done:** Tarea terminada y ya hace parte del software funcional.

### Reglas de operación

- Como el desarrollo del software se hará en solitario, sólo se permitirá un máximo de una tarea en la columna *En Curso*, por lo que no se iniciará otra tarea hasta que la que la que esté en curso pase a *Pruebas* o *Completado*

- Cada tarjeta representará una tarea que pueda realizarse en un plazo máximo de 1 a 2 días. Las tarjetas no deben ser una tarea grande, como una funcionalidad completa, sino partes concretas de esta. Esto se implementará así para detectar cuellos de botella; si en algún momento se estanca una actividad por tener una sobrecarga de etapas, puede reestructurarse para mejorar el flujo.

## Arquitectura
### Monolito modular
Se usa una arquitecura modular con el fin de facilitar el despliegue de la aplicación a internet, pero manteniendo una separación de funcionalidades de manera interna al código para facilitar la escalabilidad y el mantenimiento.

### Arquitectura de Capas

- *Capa de Presentación (Frontend)*: Se desarrolla en React (Vite). Se limita a cómo mostrar la información y capturar laws solicitudes del usuario.
- *Capa de Lógica (Servicios)*: Se manejan las reglas del negocio, valida datos y ejecuta operaciones solicitadas dedsde en Frontend.
- *Capa de Acceso a Datos (Repositorio):* Se centra en comunicarse con la BD. Toda consulta o modificación de datos se realiza a través de esta capa.

## Stack tecnológico

- Frontend: Framework React(Vite)
- Backend: Node.js/Express
- Base de datos: PostgreSQL administrado por Supabase

*La comunicación entre el frontend y el backend se realiza con API REST mediante peticiones HTTP en formato JSON*