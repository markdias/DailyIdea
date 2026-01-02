import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { LearningChallenge } from '@/components/learning-challenge';
import { generateLearningTasks } from '@/constants/learning-tasks';
import { useStorage } from '@/hooks/use-storage';

interface ChallengeProgress {
  currentDay: number;
  streak: number;
  lastCompletedDate: string | null;
  tasks: ReturnType<typeof generateLearningTasks>;
}

export default function LearningChallengeScreen() {
  const defaultTasks = generateLearningTasks();
  
  const { value: progress, setValue: setProgress } = useStorage<ChallengeProgress>('learning-challenge', {
    currentDay: 1,
    streak: 0,
    lastCompletedDate: null,
    tasks: defaultTasks,
  });

  const handleCompleteTask = (day: number) => {
    const updatedTasks = progress.tasks.map(task => 
      task.day === day ? { ...task, completed: true, completedDate: new Date().toISOString() } : task
    );
    
    const today = new Date().toDateString();
    const lastCompleted = progress.lastCompletedDate ? new Date(progress.lastCompletedDate).toDateString() : null;
    
    let newStreak = progress.streak;
    if (lastCompleted === today) {
      // Already completed today, no change
    } else if (lastCompleted === new Date(Date.now() - 86400000).toDateString()) {
      // Completed yesterday, increment streak
      newStreak = progress.streak + 1;
    } else {
      // Streak broken or first completion
      newStreak = 1;
    }

    const newProgress = {
      ...progress,
      currentDay: Math.min(day + 1, 365),
      streak: newStreak,
      lastCompletedDate: new Date().toISOString(),
      tasks: updatedTasks,
    };

    setProgress(newProgress);
  };

  const totalCompleted = progress.tasks.filter(task => task.completed).length;

  return (
    <ThemedView style={styles.container}>
      <LearningChallenge
        tasks={progress.tasks}
        currentDay={progress.currentDay}
        streak={progress.streak}
        totalCompleted={totalCompleted}
        onCompleteTask={handleCompleteTask}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});