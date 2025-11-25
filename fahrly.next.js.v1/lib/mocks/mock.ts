export type TripStatus = "abgeschlossen" | "storniert" | "in bearbeitung";

export type Trip = {
  id: string;
  startedAt: string;
  startedAtFormatted: string;
  driverId: string;
  driverName: string;
  vehicleName: string;
  from: string;
  to: string;
  durationMin: number;
  revenueEur: number;
  status: TripStatus;
  lat: number;
  lng: number;
  mapLeft: string;
  mapTop: string;
};

export type Driver = {
  id: string;
  name: string;
};

const driverNames = [
  "Max Müller", "Anna Schmidt", "Thomas Weber", "Sarah Fischer", "Michael Wagner",
  "Julia Becker", "Daniel Hoffmann", "Lisa Bauer", "Stefan Klein", "Nicole Schulz",
  "Andreas Koch", "Melanie Richter", "Christian Lange", "Jessica Wolf", "Sebastian Schröder",
  "Nina Neumann", "Florian Zimmermann", "Laura Braun", "Tobias Werner", "Julia Hartmann"
];

export const MOCK_DRIVERS: Driver[] = driverNames.map((name, idx) => ({
  id: `driver-${idx + 1}`,
  name,
}));

const vehicleNames = [
  "VW Golf", "BMW 3er", "Mercedes C-Klasse", "Audi A4", "VW Passat",
  "BMW 5er", "Mercedes E-Klasse", "Audi A6", "VW Tiguan", "BMW X3",
  "Mercedes GLC", "Audi Q5", "VW Touran", "BMW 1er", "Mercedes A-Klasse"
];

const locations = [
  "München Hauptbahnhof", "Flughafen München", "Marienplatz", "Olympiapark", "Englischer Garten",
  "Schwabing", "Maxvorstadt", "Isarvorstadt", "Sendling", "Laim", "Pasing", "Giesing",
  "Bergmannstraße", "Leopoldstraße", "Maximilianstraße", "Ludwigstraße", "Brienner Straße"
];

class SeededPRNG {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  between(min: number, max: number): number {
    return this.next() * (max - min) + min;
  }

  element<T>(arr: T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}.${month}.${year}, ${hours}:${minutes}`;
}

const munichCenter = { lat: 48.1351, lng: 11.5820 };
const fixedSeed = 12345;
const rng = new SeededPRNG(fixedSeed);

const baseDate = new Date('2024-11-20T00:00:00Z');
const startDate = new Date(baseDate.getTime() - 14 * 24 * 60 * 60 * 1000);

function generateTrips(count: number, seed: number): Trip[] {
  const rng = new SeededPRNG(seed);
  const trips: Trip[] = [];

  for (let i = 0; i < count; i++) {
    const startedAt = new Date(startDate.getTime() + rng.between(0, 14 * 24 * 60 * 60 * 1000));
    const driver = rng.element(MOCK_DRIVERS);
    const statusRand = rng.next();
    const status: TripStatus = statusRand > 0.1 
      ? "abgeschlossen" 
      : statusRand > 0.05 
      ? "storniert" 
      : "in bearbeitung";
    
    const durationMin = Math.floor(rng.between(15, 120));
    const revenueEur = status === "storniert" ? 0 : parseFloat(rng.between(5, 80).toFixed(2));
    
    const lat = munichCenter.lat + rng.between(-0.1, 0.1);
    const lng = munichCenter.lng + rng.between(-0.1, 0.1);
    const mapLeft = `${50 + (lng - 11.5820) * 500}%`;
    const mapTop = `${50 + (lat - 48.1351) * 500}%`;
    
    trips.push({
      id: `trip-${i + 1}`,
      startedAt: startedAt.toISOString(),
      startedAtFormatted: formatDateTime(startedAt.toISOString()),
      driverId: driver.id,
      driverName: driver.name,
      vehicleName: rng.element(vehicleNames),
      from: rng.element(locations),
      to: rng.element(locations),
      durationMin,
      revenueEur,
      status,
      lat,
      lng,
      mapLeft,
      mapTop,
    });
  }

  return trips.sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());
}

export const MOCK_TRIPS: Trip[] = generateTrips(40, 1337);
