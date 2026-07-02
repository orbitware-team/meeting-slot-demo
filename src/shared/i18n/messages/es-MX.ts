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
};
