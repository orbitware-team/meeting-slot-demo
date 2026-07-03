import type { TranslationKeys } from './translation.types';

export const esMX: TranslationKeys = {
  // App title
  appTitle: 'Demo de Meeting Slot',
  appSubtitle: 'Encuentra el momento perfecto para tu reunión — sin conflictos, sin complicaciones.',
  
  // Navigation
  viewAvailability: 'Ver Disponibilidad',
  back: 'Regresar',
  weeklyAvailability: 'Disponibilidad Semanal',
  
  // User selector
  viewingAs: 'Viendo como:',
  guestName: 'Invitado',
  
  // Week view
  previousWeek: 'Semana anterior',
  nextWeek: 'Semana siguiente',
  today: 'Hoy',
  availableSlots: '{count} espacio{plural, one {} other {s}} disponible{plural, one {} other {s}} esta semana',
  
  // Calendar
  busy: 'Ocupado',
  booked: 'Reservado',
  
  // Weekday names (short)
  weekdays: {
    sun: 'Dom',
    mon: 'Lun',
    tue: 'Mar',
    wed: 'Mié',
    thu: 'Jue',
    fri: 'Vie',
    sat: 'Sáb',
  },
  
  // Month names (short)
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
  
  // Language selector
  languageSelector: 'Idioma',
  languageSelectorAria: 'Seleccionar idioma',
  
  // Booking
  bookEarliestSlot: 'Reservar horario más temprano disponible',
  bookingConfirmation: 'Confirmar Reserva',
  cancel: 'Cancelar',
  confirm: 'Confirmar',
  bookingFor: 'Reserva para',
  date: 'Fecha',
  time: 'Hora',
  duration: 'Duración',
  timezone: 'Zona horaria',
  bookingSuccess: 'Horario reservado correctamente.',
  noAvailableSlots: 'No hay horarios disponibles con al menos una hora de anticipación.',
  clearBookings: 'Limpiar todas las reservas',
  clearBookingsConfirm: '¿Estás seguro de que quieres limpiar todas las reservas?',
  minutes: 'minutos',
  selectParticipants: 'Seleccionar Participantes',
  selectParticipantsSubtitle: 'Elige quién asistirá a esta reunión',
  participantSelected: 'participante seleccionado',
  participantsSelected: 'participantes seleccionados',
};
