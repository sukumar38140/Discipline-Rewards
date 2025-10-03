import { BehaviorCard } from '../BehaviorCard';
import { BookOpen } from 'lucide-react';

export default function BehaviorCardExample() {
  return (
    <BehaviorCard 
      name="Completed Homework" 
      points={50} 
      icon={BookOpen} 
      type="positive" 
      category="Academic"
      onClick={() => console.log('Behavior clicked')}
    />
  );
}
