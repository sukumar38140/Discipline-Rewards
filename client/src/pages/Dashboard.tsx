import { useState } from "react";
import { Card } from "@/components/ui/card";
import { StatsCard } from "@/components/StatsCard";
import { BehaviorCard } from "@/components/BehaviorCard";
import { ActivityItem } from "@/components/ActivityItem";
import { PointsDisplay } from "@/components/PointsDisplay";
import { AddBehaviorDialog } from "@/components/AddBehaviorDialog";
import { ProgressChart } from "@/components/ProgressChart";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Trophy, TrendingUp, Award, BookOpen, Home, Utensils, Smile, X } from "lucide-react";
import heroImage from "@assets/generated_images/Achievement_hero_banner_illustration_8affe517.png";

const behaviorTemplates = [
  { name: "Completed Homework", points: 50, icon: BookOpen, type: "positive" as const, category: "Academic" },
  { name: "Cleaned Room", points: 30, icon: Home, type: "positive" as const, category: "Chores" },
  { name: "Ate Healthy Meal", points: 20, icon: Utensils, type: "positive" as const, category: "Personal" },
  { name: "Helped Someone", points: 40, icon: Smile, type: "positive" as const, category: "Social" },
  { name: "Broke a Rule", points: -25, icon: X, type: "negative" as const, category: "Other" },
];

export default function Dashboard() {
  //todo: remove mock functionality
  const [activities, setActivities] = useState([
    { id: 1, name: "Completed Homework", points: 50, icon: BookOpen, type: "positive" as const, timestamp: "2 hours ago" },
    { id: 2, name: "Cleaned Room", points: 30, icon: Home, type: "positive" as const, timestamp: "5 hours ago" },
    { id: 3, name: "Broke a Rule", points: -25, icon: X, type: "negative" as const, timestamp: "Yesterday" },
  ]);

  const [totalPoints, setTotalPoints] = useState(1250);

  const handleAddBehavior = (behavior: { name: string; points: number; type: string; category: string }) => {
    const icons = { academic: BookOpen, chores: Home, personal: Utensils, social: Smile, other: X };
    const icon = icons[behavior.category.toLowerCase() as keyof typeof icons] || BookOpen;
    
    const newActivity = {
      id: Date.now(),
      name: behavior.name,
      points: behavior.type === "positive" ? behavior.points : -behavior.points,
      icon,
      type: behavior.type as "positive" | "negative",
      timestamp: "Just now"
    };

    setActivities([newActivity, ...activities]);
    setTotalPoints(prev => prev + (behavior.type === "positive" ? behavior.points : -behavior.points));
    console.log('Behavior added:', behavior);
  };

  const handleTemplateClick = (template: typeof behaviorTemplates[0]) => {
    handleAddBehavior({
      name: template.name,
      points: template.points,
      type: template.type,
      category: template.category
    });
  };

  //todo: remove mock functionality
  const chartData = [
    { date: 'Mon', points: 200 },
    { date: 'Tue', points: 350 },
    { date: 'Wed', points: 280 },
    { date: 'Thu', points: 450 },
    { date: 'Fri', points: 520 },
    { date: 'Sat', points: 380 },
    { date: 'Sun', points: 600 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div 
        className="relative h-80 bg-gradient-to-br from-primary/20 via-chart-2/20 to-background overflow-hidden"
      >
        <img 
          src={heroImage} 
          alt="Achievement" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-chart-2/30 to-background/80" />
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-8">
          <div className="flex justify-end">
            <ThemeToggle />
          </div>
          
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-2">Reward Tracker</h1>
            <p className="text-lg opacity-90 mb-6">Track your progress and earn rewards</p>
            <PointsDisplay points={totalPoints} label="Total Points" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard title="Total Points" value={totalPoints.toLocaleString()} icon={Trophy} subtitle="+120 this week" />
          <StatsCard title="Current Streak" value="7 days" icon={TrendingUp} subtitle="Keep it up!" />
          <StatsCard title="Level" value="5" icon={Award} subtitle="Next: 1,500 pts" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Quick Actions</h2>
                <AddBehaviorDialog onAdd={handleAddBehavior} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {behaviorTemplates.map((template) => (
                  <BehaviorCard
                    key={template.name}
                    {...template}
                    onClick={() => handleTemplateClick(template)}
                  />
                ))}
              </div>
            </div>

            <ProgressChart data={chartData} />
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              {activities.length === 0 ? (
                <EmptyState 
                  title="No activity yet" 
                  description="Start logging behaviors to see your progress here!"
                />
              ) : (
                <div className="divide-y divide-border">
                  {activities.map((activity) => (
                    <ActivityItem key={activity.id} {...activity} />
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
