/** A moment held together: "Tue 6:10 pm" and "6:27 am" never break between the day and the clock or before "am"/"pm", so a label that
 *  wraps never leaves "Tue" at the end of one line and "6:10 pm" at the start of the next, or "am" alone (Design T2, a figure is whole or
 *  absent). The view model's own text keeps its plain spaces for everything else. */
export const holdWeekday = (s: string): string => s
  .replace(/(\d{1,2}:\d{2}) (am|pm)\b/g, '$1\u00a0$2')
  .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (?=\d)/g, '$1\u00a0');
