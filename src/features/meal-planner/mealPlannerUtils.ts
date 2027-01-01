export function getWeekStart(date: Date = new Date()): Date {

    const startOfWeek = new Date(date);

    const dayOfWeek = startOfWeek.getDay();

    startOfWeek.setDate(startOfWeek.getDate() - dayOfWeek);

    return startOfWeek;
    
}


export function getWeekDates(date: Date = new Date()): Date[] {
  const weekStart = getWeekStart(date);

  return Array.from({ length: 7 }).map((_, index) => {
    const currentDate = new Date(weekStart);
    
    currentDate.setDate(currentDate.getDate() + index);

    return currentDate;
  });
}

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}