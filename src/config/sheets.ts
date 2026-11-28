/**
 * URL de l'aplicació web de Google Apps Script per registrar la participació
 * de l'alumnat al full de càlcul de Google Sheets (una pestanya per curs).
 */
export const SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_SHEETS_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbzDOGUO9WTIEgTmkonB1x9whfFwfiENi9TkPA4E4NBifJuJYLpu9fBdhz145ktzWOhdBg/exec';
