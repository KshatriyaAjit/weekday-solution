# Weekday Sum Solution

This project implements a JavaScript function that:
- Takes a dictionary of dates (`YYYY-MM-DD`) and integer values.
- Returns a dictionary mapping weekdays (`Mon`–`Sun`) to summed values.
- Fills missing weekdays using the mean of the previous and next day values.

---

## 🧮 Example

**Input:**
```js
{
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
}
