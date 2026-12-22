/** A few made-up cars around Penn State Abington, so a driver has something to find on a fresh start. */
const CARS = [
  { make: 'Toyota', model: 'Corolla', seats: 5, hourlyRate: 8, lat: 40.1172, lon: -75.1086, front: true, back: true },
  { make: 'Honda', model: 'Fit', seats: 5, hourlyRate: 7.5, lat: 40.1121, lon: -75.1183, front: true, back: false },
  { make: 'Subaru', model: 'Outback', seats: 5, hourlyRate: 11, lat: 40.1248, lon: -75.1164, front: true, back: true },
  { make: 'Chrysler', model: 'Pacifica', seats: 7, hourlyRate: 14, lat: 40.1034, lon: -75.1249, front: false, back: true },
  { make: 'Hyundai', model: 'Kona Electric', seats: 5, hourlyRate: 12, lat: 40.1402, lon: -75.1146, front: true, back: true },
];

/** @param {number} lenderId the user who owns the sample cars */
export const sampleCars = lenderId => CARS.map(({ lat, lon, front, back, ...car }, i) => ({
  id: i + 1, lenderId, ...car, location: { lat, lon }, cameras: { front, back }, available: true,
}));
