# Travel App

Pick a place in Bangladesh and get a day plan, a cost estimate and a packing list.

![Preview](preview.webp)

## Features

- Six destinations, filtered by type
- A day-by-day plan you can add to or cut
- Cost estimate by group size, days and style
- Packing checklist for each trip

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer. There are no packages to install.

```
git clone https://github.com/atikurNSU/travel-app.git
cd travel-app
npm start
```

Then open http://localhost:3006. The app starts with sample data. **Reset demo** at the bottom of the page brings it back.

If you open `index.html` without the server, the app still works but saves in the browser instead of the database.

## Database

The data is saved in a SQLite file, `data/app.db`, which is made the first time you start the app. It is not part of this repository.

- `trips`: destination, dates, group size and style
- `activities`: the plan for each day
- `packed_items`: what is ticked off the packing list

The page sends its data to `/api/state` after each change, and the server saves it to these tables in one transaction. `meta` holds a version number, so an old tab cannot overwrite newer data. The app has one shared set of data and no user accounts, and the server only answers on your own computer.

## Files

- `index.html`, `travel.js`: the page, its screens and logic
- `kit.js`, `kit.css`: helpers and base styles
- `server.js`: the web server and API
- `schema.sql`, `db.js`: the tables, and the code that reads and writes them
- `test/`: tests, run with `npm test`

## About

Owner: [atikurNSU](https://github.com/atikurNSU)

Costs are rough sample figures, not quotes. The list of places is in `travel.js`.

## License

[MIT](LICENSE)
