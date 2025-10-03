import { ProgressChart } from '../ProgressChart';

export default function ProgressChartExample() {
  const mockData = [
    { date: 'Mon', points: 200 },
    { date: 'Tue', points: 350 },
    { date: 'Wed', points: 280 },
    { date: 'Thu', points: 450 },
    { date: 'Fri', points: 520 },
    { date: 'Sat', points: 380 },
    { date: 'Sun', points: 600 },
  ];

  return <ProgressChart data={mockData} />;
}
