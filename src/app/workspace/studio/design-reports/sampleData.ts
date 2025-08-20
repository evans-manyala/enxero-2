export interface SampleData {
  id: number;
  category: string;
  value: number;
  date: string;
  [key: string]: string | number | boolean | null | undefined;
}

export const sampleData: SampleData[] = [
  { id: 1, category: 'A', value: 10, date: '2023-01-01' },
  { id: 2, category: 'B', value: 20, date: '2023-01-02' },
  { id: 3, category: 'C', value: 15, date: '2023-01-03' },
  { id: 4, category: 'A', value: 12, date: '2023-01-04' },
  { id: 5, category: 'B', value: 25, date: '2023-01-05' },
  { id: 6, category: 'C', value: 18, date: '2023-01-06' },
  { id: 7, category: 'A', value: 15, date: '2023-01-07' },
  { id: 8, category: 'B', value: 22, date: '2023-01-08' },
  { id: 9, category: 'C', value: 20, date: '2023-01-09' },
  { id: 10, category: 'A', value: 18, date: '2023-01-10' },
];
 