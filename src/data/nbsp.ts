/** Espaces insécables devant ? ! : ; » € $ et après «, pour ne pas les laisser seuls à la ligne. */
export const nbsp = (s: string) => s.replace(/ (?=[?!:;»€$])/g, '\u00a0').replace(/(«|€) /g, '$1\u00a0').replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');
