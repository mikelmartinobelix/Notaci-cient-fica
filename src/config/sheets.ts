/**
 * URL de l'aplicació web de Google Apps Script per registrar la participació
 * de l'alumnat al full de càlcul de Google Sheets (una pestanya per classe).
 */
export const SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_SHEETS_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbzE_fz7yzKLLb1qPtea7HulHCdsG2y8D9GPZ4-Q-eT8IBuj6dV3vQ6dtwPZB7yh0d9jPQ/exec';
