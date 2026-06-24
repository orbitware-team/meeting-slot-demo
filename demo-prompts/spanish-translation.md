Estamos agregando la primera funcionalidad orientada al workshop para Meeting Slot Demo: soporte bilingüe de interfaz para inglés y español de México.

Primero inspecciona la estructura actual del repositorio y la UI existente del calendario. Elabora el plan y antes de implementa el cambio, espera mi aprobación del mismo. Ejecuta las validaciones relevantes y resume los archivos modificados y resultados.

## Contexto

La app es un demo de calendar booking construido con React + Vite + TypeScript.

La funcionalidad actual incluye:

* Vista semanal de 5 días.
* Perfiles demo para Alice Chen, Bob Martinez, Carol Wu y Guest.
* UserProvider / useUser para manejar el perfil activo.
* WeekView, DayColumn y renderizado del time grid.
* Bloques de disponibilidad y ocupación renderizados usando el motor puro existente findAvailableSlots.
* Horarios laborales y calendarios de cada usuario renderizados en el contexto de su zona horaria.
* CSS preparado para dark mode usando custom properties existentes.

El motor de disponibilidad y los tipos del dominio de tiempo son intencionalmente puros y deben mantenerse independientes del locale de interfaz.

## Objetivo

Agregar soporte para exactamente dos locales de UI:

* en-US 
* es-MX 

Usar español (es-MX) como idioma predeterminado del workshop cuando no exista una preferencia guardada.

Esta es una funcionalidad para el workshop: los asistentes deben poder cambiar visualmente toda la interfaz entre español e inglés y ver cómo se actualizan inmediatamente los labels del calendario, controles, navegación, estados vacíos y etiquetas de accesibilidad.

## Requisitos de arquitectura

Crea una capa interna ligera de i18n. No agregues i18next, react-i18next ni otra dependencia de internacionalización para este demo de solo dos idiomas.

Ubicación sugerida:

```txt
src/shared/i18n/
  locale.types.ts
  LocaleProvider.tsx
  useLocale.ts
  useTranslations.ts
  formatters.ts
  messages/
    en-US.ts
    es-MX.ts
```

Adapta esta estructura si las convenciones actuales del repositorio sugieren una alternativa más clara.

### Comportamiento de locale

* Soportar únicamente en-US y es-MX.
* Usar es-MX por defecto cuando no exista una preferencia guardada.
* Persistir el locale seleccionado en localStorage.
* Restaurar el locale guardado después de refresh.
* Actualizar document.documentElement.lang cuando cambie el locale.
* No inferir automáticamente el idioma desde el navegador. El comportamiento del workshop debe ser determinista.
* Agregar un selector compacto y accesible de idioma en el header principal o en otra ubicación global evidente.
* El selector debe mostrar claramente ES y EN.
* Asegurar que el control funcione correctamente con el styling actual de dark mode.

## Enfoque de traducciones

Usa diccionarios de mensajes en TypeScript con tipado fuerte.

* Inglés debe definir la forma canónica de las translation keys.
* Español debe validarse contra la estructura de claves del inglés.
* Si faltan keys en español, TypeScript debe fallar durante validación.
* Para mensajes dinámicos, utiliza funciones de traducción en vez de interpolaciones hardcodeadas o pluralización manual dispersa.

Ejemplos de copy que debe traducirse:

* Título de la app.
* Labels del selector de perfiles.
* Nombre visible del perfil Guest.
* Controles de semana anterior, semana siguiente y Today.
* Labels de ocupado y disponible.
* Labels de accesibilidad del calendario.
* Estados vacíos.
* Cualquier helper text visible.
* Labels del selector de idioma.
* Labels relacionados con escenarios o perfiles que hoy se muestren en UI.
* Título del documento si existe.

Traduce los nombres de eventos mock que formen parte de fixtures del demo cuando se rendericen como texto controlado por la app.

No traduzcas:

* IDs de perfiles.
* Test IDs internos.
* IDs IANA de zonas horarias.
* Códigos de error de APIs o providers.
* Valores del motor central ni cálculos de disponibilidad.
* Texto de eventos externos que en el futuro pueda venir directamente de Google Calendar.

## Formato de fechas y horas

Usa Intl.DateTimeFormat mediante helpers centralizados.

Requisitos:

* Los labels de día y fecha del calendario deben reaccionar al locale seleccionado.
* Inglés puede usar formato AM/PM.
* Español debe usar formato de 24 horas.
* Preservar el significado actual de los horarios laborales y la lógica de zonas horarias de cada usuario.
* No modificar date arithmetic ni el comportamiento de findAvailableSlots como parte de este cambio.
* El locale debe afectar únicamente la presentación, nunca los resultados de scheduling.

Ten cuidado de no convertir accidentalmente la semántica de business hours entre zonas horarias al formatear labels.

## Testing

Agrega o actualiza pruebas que cubran al menos:

1. Español es el locale predeterminado cuando no existe valor guardado.
2. La interfaz renderiza texto en español como Hoy.
3. Cambiar a inglés renderiza Today.
4. El locale seleccionado persiste después de simular remount o reload.
5. <html lang> cambia correctamente entre es-MX y en-US.
6. Una fecha fija del calendario se formatea distinto para inglés y español.
7. Cambiar el locale no altera el resultado de findAvailableSlots.
8. Los catálogos de traducciones son type-safe y contienen las mismas claves requeridas.

Usa fechas deterministas en pruebas.

## Styling y accesibilidad

* Asegura que el selector de idioma sea accesible por teclado.
* Proporciona valores de aria-label traducidos.
* Mantén contraste adecuado en dark mode.
* Evita layout shifts o regresiones en el calendar grid provocados por labels más largos en español.
* Mantén la solución responsive en el breakpoint móvil actual.

## Documentación

Actualiza el README con:

* Locales soportados.
* Comportamiento del idioma predeterminado.
* Cómo se guarda la preferencia de locale.
* La separación intencional entre locale/presentación y lógica de scheduling/time zones.

## Criterios de finalización

Antes de terminar:

* Ejecuta los tests.
* Ejecuta lint/type-check si existen scripts disponibles.
* Ejecuta un production build.
* Reporta fallas preexistentes por separado de fallas introducidas por este cambio.
* Resume decisiones de implementación, archivos afectados y resultados de validación.

No implementes Google SSO, importación de Google Calendar, Discord, servicios backend ni locales adicionales en este cambio.
