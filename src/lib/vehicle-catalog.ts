import type { FuelType, VehicleType } from '@/types';

export interface VehicleCatalogItem {
  manufacturer: string;
  model: string;
  type: VehicleType;
  fuelType: FuelType;
}

export const INDIAN_VEHICLE_CATALOG: VehicleCatalogItem[] = [
  // Scooters
  { manufacturer: 'TVS', model: 'Jupiter', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Jupiter 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Ntorq 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'iQube', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Honda', model: 'Activa 6G', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Activa 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Dio', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Suzuki', model: 'Access 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Suzuki', model: 'Burgman Street', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Suzuki', model: 'Avenis', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'Fascino 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'RayZR 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'Aerox 155', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Ola', model: 'S1 Pro', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Ola', model: 'S1 Air', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Ola', model: 'S1 X', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Ather', model: '450X', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Ather', model: 'Rizta', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Bajaj', model: 'Chetak', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Hero', model: 'Destini 125', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'Pleasure Plus', type: 'Scooter', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'Xoom 110', type: 'Scooter', fuelType: 'Petrol' },

  // Motorcycles / Bikes
  { manufacturer: 'Hero', model: 'Splendor Plus', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'HF Deluxe', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'Passion Pro', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'Glamour', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Hero', model: 'Xpulse 200', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Shine 125', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'SP 125', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Unicorn', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'CB350', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Bajaj', model: 'Pulsar 150', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Bajaj', model: 'Pulsar NS200', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Bajaj', model: 'Pulsar N160', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Bajaj', model: 'Platina 110', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Bajaj', model: 'Dominar 400', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Apache RTR 160', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Apache RTR 200', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Raider 125', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'TVS', model: 'Ronin', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Royal Enfield', model: 'Classic 350', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Royal Enfield', model: 'Hunter 350', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Royal Enfield', model: 'Bullet 350', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Royal Enfield', model: 'Meteor 350', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Royal Enfield', model: 'Himalayan 450', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'FZ-S Fi', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'MT-15', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'Yamaha', model: 'R15 V4', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'KTM', model: 'Duke 200', type: 'Bike', fuelType: 'Petrol' },
  { manufacturer: 'KTM', model: 'Duke 390', type: 'Bike', fuelType: 'Petrol' },

  // Cars
  { manufacturer: 'Maruti Suzuki', model: 'Swift', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'Baleno', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'WagonR', type: 'Car', fuelType: 'CNG' },
  { manufacturer: 'Maruti Suzuki', model: 'Alto K10', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'Dzire', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'Brezza', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'Ertiga', type: 'Car', fuelType: 'CNG' },
  { manufacturer: 'Maruti Suzuki', model: 'Fronx', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Maruti Suzuki', model: 'Grand Vitara', type: 'Car', fuelType: 'Hybrid' },
  { manufacturer: 'Hyundai', model: 'Creta', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Hyundai', model: 'i20', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Hyundai', model: 'Grand i10 Nios', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Hyundai', model: 'Venue', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Hyundai', model: 'Exter', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Hyundai', model: 'Verna', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Tata', model: 'Nexon', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Tata', model: 'Nexon EV', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Tata', model: 'Punch', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Tata', model: 'Punch EV', type: 'EV', fuelType: 'Electric' },
  { manufacturer: 'Tata', model: 'Tiago', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Tata', model: 'Altroz', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Tata', model: 'Harrier', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Tata', model: 'Safari', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Mahindra', model: 'Scorpio-N', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Mahindra', model: 'XUV700', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Mahindra', model: 'XUV 3XO', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Mahindra', model: 'Thar', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Mahindra', model: 'Bolero', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Kia', model: 'Seltos', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Kia', model: 'Sonet', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Kia', model: 'Carens', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Toyota', model: 'Innova Hycross', type: 'Car', fuelType: 'Hybrid' },
  { manufacturer: 'Toyota', model: 'Innova Crysta', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Toyota', model: 'Fortuner', type: 'Car', fuelType: 'Diesel' },
  { manufacturer: 'Toyota', model: 'Glanza', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'City', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Amaze', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Honda', model: 'Elevate', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Skoda', model: 'Kushaq', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Skoda', model: 'Slavia', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Volkswagen', model: 'Taigun', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'Volkswagen', model: 'Virtus', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'MG', model: 'Hector', type: 'Car', fuelType: 'Petrol' },
  { manufacturer: 'MG', model: 'Windsor EV', type: 'EV', fuelType: 'Electric' },

  // Auto-rickshaws & Commercial
  { manufacturer: 'Bajaj', model: 'RE Compact', type: 'Auto-rickshaw', fuelType: 'CNG' },
  { manufacturer: 'Piaggio', model: 'Ape City', type: 'Auto-rickshaw', fuelType: 'CNG' },
  { manufacturer: 'Tata', model: 'Ace Gold', type: 'Commercial vehicle', fuelType: 'Diesel' },
  { manufacturer: 'Ashok Leyland', model: 'Dost', type: 'Commercial vehicle', fuelType: 'Diesel' },
  { manufacturer: 'Mahindra', model: 'Bolero Pik-Up', type: 'Commercial vehicle', fuelType: 'Diesel' }
];

export const MANUFACTURER_SUGGESTIONS: string[] = Array.from(
  new Set(INDIAN_VEHICLE_CATALOG.map((item) => item.manufacturer))
);

export function searchModels(query: string, manufacturerFilter?: string): VehicleCatalogItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const mFilter = (manufacturerFilter || '').trim().toLowerCase();

  return INDIAN_VEHICLE_CATALOG.filter((item) => {
    const modelMatch = item.model.toLowerCase().includes(q);
    const fullMatch = `${item.manufacturer} ${item.model}`.toLowerCase().includes(q);
    if (!modelMatch && !fullMatch) return false;
    if (mFilter && !item.manufacturer.toLowerCase().includes(mFilter)) {
      return modelMatch; // still match model if user typed model first
    }
    return true;
  })
    .sort((a, b) => {
      const aStarts = a.model.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.model.toLowerCase().startsWith(q) ? 0 : 1;
      return aStarts - bStarts;
    })
    .slice(0, 6);
}

export function searchManufacturers(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return MANUFACTURER_SUGGESTIONS.filter((m) => m.toLowerCase().includes(q))
    .sort((a, b) => {
      const aStarts = a.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.toLowerCase().startsWith(q) ? 0 : 1;
      return aStarts - bStarts;
    })
    .slice(0, 6);
}
