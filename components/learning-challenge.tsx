import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LearningTask } from '@/constants/learning-tasks';
import { IconSymbol } from './ui/icon-symbol';
import * as Haptics from 'expo-haptics';

interface LearningChallengeProps {
  tasks: LearningTask[];
  currentDay: number;
  streak: number;
  totalCompleted: number;
  onCompleteTask: (day: number) => void;
}

const difficultyColors = {
  'Beginner': '#4CAF50',
  'Easy': '#8BC34A',
  'Medium': '#FF9800',
  'Hard': '#FF5722',
  'Expert': '#9C27B0',
};

export function LearningChallenge({ tasks, currentDay, streak, totalCompleted, onCompleteTask }: LearningChallengeProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const currentTask = tasks.find(task => task.day === currentDay);
  const progressPercentage = (totalCompleted / 365) * 100;

  const handleCompleteTask = () => {
    if (currentTask && !currentTask.completed) {
      onCompleteTask(currentDay);
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  };

  const formatProgress = (percentage: number) => {
    return Math.round(percentage);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Progress Overview */}
      <ThemedView style={styles.overviewContainer}>
        <ThemedView style={styles.statsRow}>
          <ThemedView style={styles.statBox}>
            <ThemedText type="title" style={styles.statNumber}>{currentDay}</ThemedText>
            <ThemedText type="default" style={styles.statLabel}>Current Day</ThemedText>
          </ThemedView>
          <ThemedView style={styles.statBox}>
            <ThemedText type="title" style={styles.statNumber}>{streak}</ThemedText>
            <ThemedText type="default" style={styles.statLabel}>Day Streak</ThemedText>
          </ThemedView>
          <ThemedView style={styles.statBox}>
            <ThemedText type="title" style={styles.statNumber}>{totalCompleted}</ThemedText>
            <ThemedText type="default" style={styles.statLabel}>Completed</ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Progress Bar */}
        <ThemedView style={styles.progressContainer}>
          <ThemedView style={styles.progressBarBackground}>
            <ThemedView 
              style={[
                styles.progressBarFill,
                { width: `${progressPercentage}%`, backgroundColor: colors.tint }
              ]} 
            />
          </ThemedView>
          <ThemedText type="default" style={styles.progressText}>
            {formatProgress(progressPercentage)}% Complete
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Daily Challenge */}
      <ThemedView style={styles.dailyChallengeContainer}>
        <ThemedView style={styles.headerRow}>
          <ThemedText type="subtitle" style={styles.dailyTitle}>
            Day {currentDay} Challenge
          </ThemedText>
          {currentTask?.completed && (
            <IconSymbol name="checkmark.circle.fill" size={24} color="#4CAF50" />
          )}
        </ThemedView>

        {currentTask && (
          <ThemedView style={styles.taskCard}>
            <ThemedView style={styles.taskHeader}>
              <ThemedText type="defaultSemiBold" style={styles.taskTitle}>
                {currentTask.title}
              </ThemedText>
              <ThemedView style={[styles.difficultyBadge, { backgroundColor: difficultyColors[currentTask.difficulty] }]}>
                <ThemedText type="default" style={styles.difficultyText}>
                  {currentTask.difficulty}
                </ThemedText>
              </ThemedView>
            </ThemedView>

            <ThemedText style={styles.taskDescription}>
              {currentTask.description}
            </ThemedText>

            <ThemedView style={styles.taskMeta}>
              <ThemedView style={styles.metaItem}>
                <IconSymbol name="clock" size={16} color={colors.icon} />
                <ThemedText type="default" style={styles.metaText}>
                  {currentTask.duration}
                </ThemedText>
              </ThemedView>
              <ThemedView style={styles.metaItem}>
                <IconSymbol name="tag" size={16} color={colors.icon} />
                <ThemedText type="default" style={styles.metaText}>
                  {currentTask.category}
                </ThemedText>
              </ThemedView>
            </ThemedView>

            {!currentTask.completed ? (
              <TouchableOpacity
                style={[styles.completeButton, { backgroundColor: colors.tint }]}
                onPress={handleCompleteTask}
              >
                <ThemedText type="defaultSemiBold" style={styles.completeButtonText}>
                  Mark as Complete
                </ThemedText>
              </TouchableOpacity>
            ) : (
              <ThemedView style={styles.completedBadge}>
                <IconSymbol name="checkmark.circle.fill" size={16} color="#4CAF50" />
                <ThemedText type="defaultSemiBold" style={styles.completedText}>
                  Completed!
                </ThemedText>
              </ThemedView>
            )}
          </ThemedView>
        )}
      </ThemedView>

      {/* Upcoming Challenges Preview */}
      <ThemedView style={styles.upcomingContainer}>
        <ThemedText type="subtitle" style={styles.upcomingTitle}>
          Coming Up
        </ThemedText>
        <ThemedText type="default" style={styles.upcomingSubtitle}>
          Next 3 days of challenges
        </ThemedText>

        {tasks.slice(currentDay, currentDay + 3).map((task) => (
          <ThemedView key={task.day} style={styles.upcomingTask}>
            <ThemedView style={styles.upcomingDayBadge}>
              <ThemedText type="defaultSemiBold" style={styles.upcomingDayText}>
                Day {task.day}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.upcomingContent}>
              <ThemedText type="defaultSemiBold" style={styles.upcomingTaskTitle}>
                {task.title}
              </ThemedText>
              <ThemedView style={styles.upcomingMeta}>
                <ThemedText type="default" style={styles.upcomingDuration}>
                  {task.duration}
                </ThemedText>
                <ThemedView style={[styles.upcomingDifficulty, { backgroundColor: difficultyColors[task.difficulty] }]}>
                  <ThemedText type="default" style={styles.difficultyText}>
                    {task.difficulty}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            </ThemedView>
          </ThemedView>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overviewContainer: {
    padding: 20,
    gap: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  statNumber: {
    fontSize: 24,
    lineHeight: 32,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.7,
  },
  progressContainer: {
    gap: 8,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    textAlign: 'center',
    fontSize: 14,
    opacity: 0.7,
  },
  dailyChallengeContainer: {
    paddingHorizontal: 20,
    gap: 15,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dailyTitle: {
    fontSize: 20,
  },
  taskCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    gap: 15,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  taskTitle: {
    flex: 1,
    fontSize: 18,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  taskDescription: {
    lineHeight: 22,
    opacity: 0.8,
  },
  taskMeta: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 14,
    opacity: 0.7,
  },
  completeButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    marginTop: 10,
  },
  completedText: {
    color: '#4CAF50',
    fontSize: 16,
  },
  upcomingContainer: {
    padding: 20,
    gap: 15,
  },
  upcomingTitle: {
    fontSize: 18,
  },
  upcomingSubtitle: {
    opacity: 0.6,
    marginTop: -10,
  },
  upcomingTask: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    gap: 15,
  },
  upcomingDayBadge: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upcomingDayText: {
    fontSize: 14,
  },
  upcomingContent: {
    flex: 1,
    gap: 4,
  },
  upcomingTaskTitle: {
    fontSize: 16,
  },
  upcomingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  upcomingDuration: {
    fontSize: 12,
    opacity: 0.6,
  },
  upcomingDifficulty: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
});