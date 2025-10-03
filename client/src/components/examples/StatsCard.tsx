import { StatsCard } from '../StatsCard';
import { Trophy } from 'lucide-react';

export default function StatsCardExample() {
  return <StatsCard title="Total Points" value="1,250" icon={Trophy} subtitle="+120 this week" />;
}
