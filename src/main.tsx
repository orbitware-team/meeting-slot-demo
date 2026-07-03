import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './calendar.css'
import { App } from './app/App'
import { LocaleProvider } from './shared/i18n'
import { BookingProvider } from './features/bookings/BookingProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <BookingProvider>
        <App />
      </BookingProvider>
    </LocaleProvider>
  </StrictMode>,
)
