/** "Tue 6:10 pm" with the day and the clock held together, so a label that wraps never leaves "Tue" at the end of one line and
 *  "6:10 pm" at the start of the next (Design T2). The view model's own text keeps its plain space for everything else. */
export const holdWeekday = (s: string): string => s.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (?=\d)/g, '$1\u00a0');
