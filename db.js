/* Moves the app's data between the page and the tables in schema.sql. */
module.exports = {
  port: 3006,
  page: 'travel.js',
  tables: ['activities', 'packed_items', 'trips'],   // emptied in this order before each save
  load(all) {
    return {
      trips: all('SELECT * FROM trips ORDER BY rowid').map(t => ({
        id: t.id, to: t.destination, from: t.start_day, d: t.days, n: t.people, style: t.style,
        days: Array.from({ length: t.days }, (_, i) => all('SELECT activity FROM activities WHERE trip_id = ? AND day = ? ORDER BY position', t.id, i + 1).map(a => a.activity)),
        pack: all('SELECT item FROM packed_items WHERE trip_id = ? ORDER BY rowid', t.id).map(p => p.item)
      }))
    };
  },
  store(add, s) {
    s.trips.forEach(t => {
      add('trips', { id: t.id, destination: t.to, start_day: t.from, days: t.d, people: t.n, style: t.style });
      t.days.forEach((list, i) => list.forEach((activity, position) => add('activities', { trip_id: t.id, day: i + 1, position, activity })));
      t.pack.forEach(item => add('packed_items', { trip_id: t.id, item }));
    });
  }
};
