export function solution(D) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const result = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

  // Step 1: Sum values by weekday
  for (let dateStr in D) {
    const date = new Date(dateStr);
    const dayIndex = (date.getDay() + 6) % 7; // Monday=0, Sunday=6
    const day = days[dayIndex];
    result[day] += D[dateStr];
  }

  // Step 2: Find indices of days that have actual values
  const known = [];
  for (let i = 0; i < days.length; i++) {
    if (result[days[i]] !== 0) known.push(i);
  }

  // Step 3: Fill gaps using linear interpolation
  for (let i = 0; i < known.length; i++) {
    const start = known[i];
    const end = known[(i + 1) % known.length];
    const startVal = result[days[start]];
    const endVal = result[days[end]];

    // handle wrap-around from Sunday → Monday
    let gap = end > start ? end - start : end + 7 - start;

    // fill in missing days between start and end
    for (let j = 1; j < gap; j++) {
      const idx = (start + j) % 7;
      result[days[idx]] = Math.round(startVal + ((endVal - startVal) / gap) * j);
    }
  }

  return result;
}
