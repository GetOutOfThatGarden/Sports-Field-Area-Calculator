export type Sport = {
  id: string;
  name: string;
  areaSqm: number;
  description: string;
  color: string;
  venueSingular: string;
  venuePlural: string;
  markingsColor?: string;
};

export const sports: Sport[] = [
  { id: 'american-football', name: 'American Football', areaSqm: 5353, description: 'NFL standard field including end zones.', color: '#166534', venueSingular: 'Field', venuePlural: 'Fields' },
  { id: 'soccer', name: 'Association Football (Soccer)', areaSqm: 7140, description: 'FIFA standard pitch.', color: '#15803d', venueSingular: 'Pitch', venuePlural: 'Pitches' },
  { id: 'rugby-union', name: 'Rugby Union', areaSqm: 10080, description: 'Maximum dimensions including in-goal areas.', color: '#14532d', venueSingular: 'Pitch', venuePlural: 'Pitches' },
  { id: 'rugby-league', name: 'Rugby League', areaSqm: 8160, description: 'Standard field including in-goal areas.', color: '#16a34a', venueSingular: 'Pitch', venuePlural: 'Pitches' },
  { id: 'gaelic-football', name: 'Gaelic Football', areaSqm: 13050, description: 'Standard GAA pitch.', color: '#22c55e', venueSingular: 'Pitch', venuePlural: 'Pitches' },
  { id: 'australian-rules', name: 'Australian Rules Football', areaSqm: 17500, description: 'Average AFL oval size.', color: '#4ade80', venueSingular: 'Oval', venuePlural: 'Ovals' },
  { id: 'field-hockey', name: 'Field Hockey', areaSqm: 5027, description: 'Standard FIH pitch.', color: '#059669', venueSingular: 'Pitch', venuePlural: 'Pitches' },
  { id: 'cricket', name: 'Cricket', areaSqm: 14700, description: 'Average cricket oval.', color: '#10b981', venueSingular: 'Oval', venuePlural: 'Ovals' },
  { id: 'baseball', name: 'Baseball', areaSqm: 9290, description: 'Average MLB field area.', color: '#047857', venueSingular: 'Field', venuePlural: 'Fields' },
  { id: 'polo', name: 'Polo', areaSqm: 40004, description: 'Standard polo field (huge!).', color: '#065f46', venueSingular: 'Field', venuePlural: 'Fields' },
  { id: 'basketball', name: 'Basketball', areaSqm: 436, description: 'Standard NBA court.', color: '#ea580c', venueSingular: 'Court', venuePlural: 'Courts' },
  { id: 'ice-hockey', name: 'Ice Hockey', areaSqm: 1580, description: 'Standard NHL rink.', color: '#ffffff', venueSingular: 'Rink', venuePlural: 'Rinks', markingsColor: '#ef4444' },
  { id: 'lacrosse', name: 'Lacrosse', areaSqm: 5523, description: 'Standard field lacrosse pitch.', color: '#0d9488', venueSingular: 'Field', venuePlural: 'Fields' },
  { id: 'olympic-pool', name: 'Olympic Swimming Pool', areaSqm: 1250, description: 'Standard 50m Olympic pool.', color: '#06b6d4', venueSingular: 'Pool', venuePlural: 'Pools' },
];
