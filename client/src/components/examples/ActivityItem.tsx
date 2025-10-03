import { ActivityItem } from '../ActivityItem';
import { BookOpen } from 'lucide-react';

export default function ActivityItemExample() {
  return (
    <ActivityItem 
      name="Completed Homework" 
      points={50} 
      icon={BookOpen} 
      type="positive" 
      timestamp="2 hours ago"
    />
  );
}
