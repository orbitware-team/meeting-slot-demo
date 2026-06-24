Vamos a implementar la primera funcionalidad de booking real dentro de Meeting Slot Demo.

Primero inspecciona la estructura actual del repositorio, la UI de calendario existente, el flujo de perfiles, y cómo `findAvailableSlots` recibe y procesa los intervalos disponibles/ocupados. Después implementa la funcionalidad, ejecuta validaciones y resume decisiones, archivos afectados y resultados.

## Objetivo

Permitir reservar un horario para **un perfil seleccionado** dentro de la UI actual.

El usuario debe poder:

1. Seleccionar manualmente un bloque de horario disponible dentro del calendario.
2. Confirmar la reserva de ese horario.
3. Presionar un botón para reservar automáticamente el horario disponible más temprano.
4. Ver la reserva reflejada visualmente en el calendario como un bloque ocupado.
5. Ver que el horario reservado deja de aparecer como disponible.

La reserva inicial debe ser local/simulada. No implementar Google Calendar write APIs, backend, autenticación ni persistencia remota.

## Regla de anticipación mínima

Nunca se debe permitir reservar un horario que comience antes de:

```txt
ahora + 1 hora
```

Ejemplo:

* Si son las 10:20, no se puede reservar algo que inicie antes de las 11:20.
* La primera opción automática debe ser el primer slot válido que además respete esa anticipación mínima.
* Si el calendario opera con una grilla fija, redondea hacia el siguiente límite válido de la grilla; nunca hacia atrás.

Esta regla debe aplicarse tanto a:

* Selección manual de horarios.
* Acción de “reservar el primer horario disponible”.

## Alcance funcional

### Selección manual

* Los bloques disponibles deben poder seleccionarse mediante click.
* Un slot seleccionado debe tener una indicación visual clara.
* No permitir seleccionar slots que ya estén ocupados, que hayan quedado en el pasado o que no cumplan la anticipación mínima de una hora.
* Al seleccionar un slot válido, mostrar una pequeña confirmación o panel de detalle antes de crear la reserva.
* La confirmación debe incluir como mínimo:

  * Perfil seleccionado.
  * Fecha.
  * Hora de inicio y término.
  * Zona horaria relevante.
  * Duración.

### Reservar primer horario disponible

Agregar un botón visible, por ejemplo:

```txt
Reservar primer horario disponible
```

Este botón debe:

1. Buscar slots válidos usando la lógica existente de disponibilidad.
2. Excluir horarios anteriores a `now + 1 hora`.
3. Elegir el slot más temprano cronológicamente.
4. Crear una reserva local para el perfil activo.
5. Mostrar feedback claro de éxito.
6. Mostrar un estado entendible si no existe ningún horario disponible que cumpla las reglas.

### Estado de bookings

Diseña el modelo para que sea extensible a reservas con múltiples perfiles más adelante.

No construyas la UI multi-perfil todavía, pero evita modelar una reserva como algo exclusivo de un solo usuario.

La estructura debe poder evolucionar hacia algo conceptualmente similar a:

```ts
type Booking = {
  id: string;
  participantIds: string[];
  start: string;
  end: string;
  status: "confirmed";
  source: "local-demo";
};
```

Para esta primera versión:

* `participantIds` contendrá únicamente el ID del perfil activo.
* Las reservas creadas deben convertirse en intervalos ocupados para recalcular disponibilidad.
* No mutar los fixtures base de perfiles demo.
* Mantener los bookings creados en un estado separado, preferiblemente mediante un `BookingProvider` o una estructura equivalente coherente con las convenciones actuales del repositorio.
* Agregar una forma simple de resetear o cancelar las reservas locales creadas durante la sesión, adecuada para un workshop.

## Arquitectura esperada

Mantén claramente separadas estas responsabilidades:

```txt
Disponibilidad base:
- Horarios laborales del perfil.
- Busy intervals demo/mock existentes.

Bookings locales:
- Reservas creadas durante la sesión.
- Se combinan con los busy intervals al calcular disponibilidad.

UI:
- Selección de slot.
- Confirmación.
- Feedback de éxito/error.
- Renderizado de bookings.
```

No modifiques la pureza de `findAvailableSlots`.

La lógica para filtrar slots por anticipación mínima debe ser testeable y no depender directamente de `new Date()` dentro de toda la aplicación. Centraliza la noción de “ahora” de una manera que permita usar fechas deterministas en tests.

## UX y visualización

Mantén consistencia con el calendario actual, dark mode, responsive layout y sistema de traducciones existente.

Requisitos visuales:

* Los bookings confirmados deben verse visualmente distintos de los busy intervals demo preexistentes.
* Los slots disponibles que no cumplan la anticipación mínima deben verse deshabilitados o no ser interactivos.
* El slot seleccionado debe ser distinguible de un slot simplemente disponible.
* Mostrar un mensaje localizado de éxito, por ejemplo:

  * “Horario reservado correctamente.”
* Mostrar un mensaje localizado cuando no existan slots válidos:

  * “No hay horarios disponibles con al menos una hora de anticipación.”
* Toda nueva UI debe usar el sistema `en-US` / `es-MX` existente.
* Agregar labels y `aria-label` accesibles para los controles nuevos.

## Time zones

Respeta la lógica existente de zonas horarias por perfil.

* La regla de `now + 1 hora` debe compararse como un instante real en el tiempo.
* La presentación debe usar el locale y zona horaria apropiados del perfil/calendario.
* No alterar los cálculos existentes de horarios laborales ni comportamiento de `findAvailableSlots`.
* Evitar errores donde una hora futura en una zona horaria se interprete incorrectamente como pasada en otra.

## Testing

Agrega o actualiza pruebas para cubrir al menos:

1. Reservar un slot manual válido crea un booking local.
2. Un booking creado se refleja como ocupado y deja de aparecer como disponible.
3. No se puede reservar un slot anterior a `now + 1 hora`.
4. El botón de reserva automática elige el primer slot válido cronológicamente.
5. La reserva automática omite slots que no cumplan la anticipación mínima.
6. Se muestra un estado apropiado cuando no existen slots elegibles.
7. Resetear o cancelar bookings restaura la disponibilidad correspondiente.
8. Un booking almacena `participantIds` como arreglo, incluso cuando solo hay un participante.
9. La funcionalidad se comporta correctamente con fechas y horas deterministas.
10. Las nuevas cadenas visibles están disponibles tanto en `es-MX` como en `en-US`.

## Documentación

Actualiza el README para incluir:

* La funcionalidad de booking local/simulado.
* La regla de anticipación mínima de una hora.
* Que los bookings actuales solo existen durante la sesión del demo.
* Que el modelo de datos está preparado para evolucionar a reuniones con múltiples participantes.
* Que no existe aún integración de escritura con Google Calendar.

## Criterios de finalización

Antes de terminar:

* Ejecuta los tests.
* Ejecuta lint y type-check si existen scripts.
* Ejecuta un production build.
* Reporta fallas preexistentes por separado de cualquier falla introducida.
* Resume las decisiones de diseño, archivos afectados, comportamiento implementado y resultados de validación.

No implementes todavía:

* Selección de múltiples perfiles.
* Google Calendar write APIs.
* Google SSO.
* Backend.
* Discord.
* Persistencia remota.
* Invitaciones por email.
