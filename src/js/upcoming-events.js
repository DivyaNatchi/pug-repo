// ============================================================
// UPCOMING EVENTS — Alpine.js mini calendar + event list
// ============================================================

document.addEventListener('alpine:init', () => {

  Alpine.data('upcomingEvents', () => ({
    today:        new Date(),
    viewDate:     new Date(),
    selectedDate: null,

    // Sample events — replace with real data / API
    events: [
      { id: 1, date: '2025-07-08', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
      { id: 2, date: '2025-07-08', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
      { id: 3, date: '2025-07-14', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
      { id: 4, date: '2025-07-14', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
      { id: 5, date: '2025-07-16', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
      { id: 6, date: '2025-07-21', title: 'Summerland at Doha Festival City', category: 'ENTERTAINMENT', location: 'Location', time: '09:00 pm', image: 'assets/images/event-placeholder.jpg' },
    ],

    init() {
      this.selectedDate = this._fmt(this.today);
    },

    get monthLabel() {
      return this.viewDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    },

    get selectedLabel() {
      if (!this.selectedDate) return '';
      const d = new Date(this.selectedDate + 'T00:00:00');
      return d.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    },

    get calendarDays() {
      const year     = this.viewDate.getFullYear();
      const month    = this.viewDate.getMonth();
      const firstDay = new Date(year, month, 1).getDay();
      const lastDay  = new Date(year, month + 1, 0).getDate();
      const prevLast = new Date(year, month, 0).getDate();
      const days     = [];

      // Days from previous month
      for (let i = firstDay - 1; i >= 0; i--) {
        days.push(this._makeDay(new Date(year, month - 1, prevLast - i), false));
      }
      // Days of current month
      for (let i = 1; i <= lastDay; i++) {
        days.push(this._makeDay(new Date(year, month, i), true));
      }
      // Days from next month — fill to 42 cells (6 rows)
      for (let i = 1; days.length < 42; i++) {
        days.push(this._makeDay(new Date(year, month + 1, i), false));
      }

      return days;
    },

    get filteredEvents() {
      if (!this.selectedDate) return [];
      return this.events.filter(e => e.date === this.selectedDate);
    },

    prevMonth() {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, 1);
    },

    nextMonth() {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, 1);
    },

    selectDate(day) {
      this.selectedDate = day.key;
    },

    _makeDay(date, isCurrentMonth) {
      const key      = this._fmt(date);
      const todayKey = this._fmt(this.today);
      return {
        key,
        num:            date.getDate(),
        isCurrentMonth,
        isToday:        key === todayKey,
        isSelected:     key === this.selectedDate,
        eventCount:     this.events.filter(e => e.date === key).length,
        label:          date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      };
    },

    _fmt(date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    },
  }));

});
