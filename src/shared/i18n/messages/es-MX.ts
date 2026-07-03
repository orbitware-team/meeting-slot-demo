import type { TranslationKeys } from '../locale.types';

export const esMX: TranslationKeys = {
  app: {
    title: 'Demo de Reserva de Reuniones',
    subtitle: 'Encuentra el momento perfecto para tu reunión — sin conflictos, sin complicaciones.',
  },
  common: {
    today: 'Hoy',
    back: 'Regresar',
    viewAvailability: 'Ver Disponibilidad',
  },
  userSelector: {
    viewingAs: 'Viendo como:',
    guest: 'Invitado',
  },
  weekView: {
    weeklyAvailability: 'Disponibilidad Semanal',
    previousWeek: 'Semana anterior',
    nextWeek: 'Semana siguiente',
    availableSlots: (count: number) => {
      return count === 1 ? '1 espacio disponible esta semana' : `${count} espacios disponibles esta semana`;
    },
  },
  calendar: {
    days: {
      sun: 'Dom',
      mon: 'Lun',
      tue: 'Mar',
      wed: 'Mié',
      thu: 'Jue',
      fri: 'Vie',
      sat: 'Sáb',
    },
    months: {
      jan: 'Ene',
      feb: 'Feb',
      mar: 'Mar',
      apr: 'Abr',
      may: 'May',
      jun: 'Jun',
      jul: 'Jul',
      aug: 'Ago',
      sep: 'Sep',
      oct: 'Oct',
      nov: 'Nov',
      dec: 'Dic',
    },
    busy: 'Ocupado',
  },
  localeSelector: {
    label: 'Idioma',
    switchToEnglish: 'Cambiar a inglés',
    switchToSpanish: 'Cambiar a español',
  },
  booking: {
    bookFirstAvailable: 'Reservar primer disponible',
    confirmBooking: 'Confirmar Reserva',
    bookingSuccess: 'Horario reservado correctamente.',
    bookingSuccessMulti: (count: number) => `Reunión reservada correctamente con ${count} participantes.`,
    noValidSlots: 'No hay horarios disponibles con al menos una hora de anticipación.',
    noValidSlotsMulti: (count: number) => `No hay horarios disponibles para los ${count} participantes con al menos una hora de anticipación.`,
    selectedSlot: 'Horario Seleccionado',
    duration: 'Duración',
    timezone: 'Zona Horaria',
    cancel: 'Cancelar',
    resetAll: 'Restablecer Todas las Reservas',
    booked: 'Reservado',
  },
  participants: {
    selectParticipants: 'Seleccionar Participantes',
    selected: (count: number) => {
      return count === 1 ? '1 participante seleccionado' : `${count} participantes seleccionados`;
    },
    minRequired: 'Se requiere al menos 1 participante',
    maxReached: 'Máximo 4 participantes',
    participants: 'Participantes',
    availableFor: 'Disponible para',
  },
};
