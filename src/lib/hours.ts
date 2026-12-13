export const days = [
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
] as const;

export type OpeningHours = Partial<Record<(typeof days)[number], {
  first?: string;
  second?: string;
}>>;
