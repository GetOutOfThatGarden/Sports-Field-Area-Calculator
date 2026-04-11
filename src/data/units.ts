export type Unit = {
  id: string;
  name: string;
  toSqm: number;
};

export const units: Unit[] = [
  { id: 'sqm', name: 'Square Meters (m²)', toSqm: 1 },
  { id: 'sqft', name: 'Square Feet (ft²)', toSqm: 0.092903 },
  { id: 'acres', name: 'Acres', toSqm: 4046.86 },
  { id: 'hectares', name: 'Hectares', toSqm: 10000 },
  { id: 'sqkm', name: 'Square Kilometers (km²)', toSqm: 1000000 },
  { id: 'sqmi', name: 'Square Miles (mi²)', toSqm: 2589988 },
];
