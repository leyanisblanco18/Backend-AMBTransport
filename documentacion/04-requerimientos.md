# Requerimientos

- Se necesita saber a qué buses se les debe realizar mantenimientos, de qué tipo (preventivo o correctivo) y cada cuánto.
- Se necesita tener una noción de tiempo sobre las vigencias de licencias, SOAT, revisiones y demás papeles para evitar sanciones económicas

## Actores involucrados en el problema
- Empresa privada para el servicio de transporte público
- Propietario del bus
- Taller de mantenimiento
- Encargado del diagnóstico de un vehículo

## Actores dentro del software

- Administrador de mantenimiento: Será el encargado de gestionar la información de los vehículos, empresas, propietarios, mantenimientos y revisiones técnico.mecánicas.

## Requisitos funcionales

### *RF-001 Registrar bus*
El software debe registrar buses de transporte público en el AMB.

**Actor:** Administrador del mantenimiento
**Descripción:**
Permite registrar la información general de un bus de transporte público para realizar el seguimiento de mantenimientos preventivos, correctivos y revisiones técnico-mecánicas.

Información de registro:
- Registro del vehículo
    - Placa. Identificación gubernamental compuesta por 3 letras seguida de 3 dígitos (Ej: ARG234)
    - Empresa operadora a la que se encuentra vinculada el  vehículo. Presenta opciones como Metrolínea, Unitransa, Cotrander, Transcolombia, Lusitania, Transgirón, TransPiecuesta u otra.
    - Clase (Ej: microbus, buseta, autobús, articulados, etc.)
    - Marca.  
    - Modelo. Año de la versión del vehiculo
    - Capacidad. Número máximo de persona dentro del vehículo.
    - Número de motor. Código alfanumérico con logitud regular entre 6 a 12 dígitos. Puede ser de más.
    - Tipo de motor (gasolina, diésel, eléctricos, híbridos, etc.)
    - Carrocería (Abierto, cerrado, etc)
    - Número de chasis. Código alfanumérico único de 17 dígitos de identificación permanente.
    - Fecha de expedicion del vehículo
    - Organismo de tránsito que expide el vehículo
- Registro del propietario (opcional)
*Este registro es opcional dependiendo de si el bus le pertenece a un propietario afiliado a la empresa de transporte o no*
    - Nombre completo
    - Cédula de Ciudadanía (C.C)
    - Número de teléfono

- Registro de documentos con vigencias
    - Revisión Técnico-mecánica, con una  vigencia inicial de 2 años desde que se registra la matrícula del vehículo y luego la vigencia será anualmente
    - Revisión preventiva, con una vigencia inicial de 2 meses

**Consideraciones**
- El registro de un bus puede registrarse parcialmente y luego completarse después
- El registro permanecerá en un estado "Pendiente" hasta que se complete la información requerida

### *RF-002 Actualizar información del bus*

### *RF-003 Consultar buses*

### *RF-004 Registrar mantenimiento preventivo*

### *RF-005 Registrar mantenimiento correctivo*

### *RF-006 Registrar revisión técnico-mecánica*

### *RF-007 Consultar historial de intervenciones*

### *RF-008 Generar alertas de vencimiento*
### *RF-009 Consultar próximos mantenimientos*
