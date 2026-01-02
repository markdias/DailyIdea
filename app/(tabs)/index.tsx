import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">1p Learning Challenge</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.heroContainer}>
        <ThemedText style={styles.heroSubtitle}>
          Transform your learning journey with the 1p challenge concept
        </ThemedText>
        <ThemedText style={styles.heroDescription}>
          Just like saving 1p, 2p, 3p... each day, complete progressively harder learning tasks. 
          Start simple and build up to expert-level challenges over 365 days!
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🎯 How It Works</ThemedText>
        <ThemedView style={styles.howItWorksContainer}>
          <ThemedView style={styles.stepItem}>
            <ThemedText type="defaultSemiBold" style={styles.stepNumber}>1</ThemedText>
            <ThemedText style={styles.stepText}>
              <ThemedText type="defaultSemiBold">Start Small:</ThemedText> Day 1 begins with simple 5-minute tasks like learning one new word
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.stepItem}>
            <ThemedText type="defaultSemiBold" style={styles.stepNumber}>2</ThemedText>
            <ThemedText style={styles.stepText}>
              <ThemedText type="defaultSemiBold">Progressive Difficulty: </ThemedText> 
              Each day adds complexity - just like 1p, 2p, 3p...
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.stepItem}>
            <ThemedText type="defaultSemiBold" style={styles.stepNumber}>3</ThemedText>
            <ThemedText style={styles.stepText}>
              <ThemedText type="defaultSemiBold">Build Mastery: </ThemedText> 
              Reach Day 365 with expert-level challenges and comprehensive skills
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">📚 Sample Challenge Progression</ThemedText>
        
        <ThemedView style={styles.sampleContainer}>
          <ThemedView style={styles.sampleCard}>
            <ThemedView style={styles.sampleHeader}>
              <ThemedText type="defaultSemiBold" style={styles.sampleDay}>Day 1</ThemedText>
              <ThemedView style={[styles.difficultyBadge, { backgroundColor: '#4CAF50' }]}>
                <ThemedText style={styles.difficultyText}>Beginner</ThemedText>
              </ThemedView>
            </ThemedView>
            <ThemedText type="defaultSemiBold" style={styles.sampleTitle}>Learn One New Word</ThemedText>
            <ThemedText style={styles.sampleDescription}>5 minutes • Vocabulary building</ThemedText>
          </ThemedView>

          <ThemedView style={styles.sampleCard}>
            <ThemedView style={styles.sampleHeader}>
              <ThemedText type="defaultSemiBold" style={styles.sampleDay}>Day 50</ThemedText>
              <ThemedView style={[styles.difficultyBadge, { backgroundColor: '#FF9800' }]}>
                <ThemedText style={styles.difficultyText}>Medium</ThemedText>
              </ThemedView>
            </ThemedView>
            <ThemedText type="defaultSemiBold" style={styles.sampleTitle}>Learn About APIs</ThemedText>
            <ThemedText style={styles.sampleDescription}>50 minutes • Understand REST APIs and make a call to a public API</ThemedText>
          </ThemedView>

          <ThemedView style={styles.sampleCard}>
            <ThemedView style={styles.sampleHeader}>
              <ThemedText type="defaultSemiBold" style={styles.sampleDay}>Day 365</ThemedText>
              <ThemedView style={[styles.difficultyBadge, { backgroundColor: '#9C27B0' }]}>
                <ThemedText style={styles.difficultyText}>Expert</ThemedText>
              </ThemedView>
            </ThemedView>
            <ThemedText type="defaultSemiBold" style={styles.sampleTitle}>Complete a Capstone Project</ThemedText>
            <ThemedText style={styles.sampleDescription}>6+ hours • Build a comprehensive application showcasing mastery of multiple skills</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.ctaContainer}>
        <Link href="/learning-challenge" asChild>
          <ThemedView style={styles.ctaButton}>
            <ThemedText type="defaultSemiBold" style={styles.ctaButtonText}>
              Start Your Learning Journey 🚀
            </ThemedText>
          </ThemedView>
        </Link>
        <ThemedText style={styles.ctaSubtitle}>
          Track your progress, build streaks, and transform your skills
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">🌟 What You&apos;ll Learn</ThemedText>
        <ThemedView style={styles.featuresGrid}>
          <ThemedView style={styles.featureItem}>
            <IconSymbol name="brain" size={24} color={Colors.light.tint} />
            <ThemedText type="defaultSemiBold" style={styles.featureTitle}>Critical Thinking</ThemedText>
          </ThemedView>
          <ThemedView style={styles.featureItem}>
            <IconSymbol name="book" size={24} color={Colors.light.tint} />
            <ThemedText type="defaultSemiBold" style={styles.featureTitle}>Reading Comprehension</ThemedText>
          </ThemedView>
          <ThemedView style={styles.featureItem}>
            <IconSymbol name="globe" size={24} color={Colors.light.tint} />
            <ThemedText type="defaultSemiBold" style={styles.featureTitle}>World Knowledge</ThemedText>
          </ThemedView>
          <ThemedView style={styles.featureItem}>
            <IconSymbol name="laptopcomputer" size={24} color={Colors.light.tint} />
            <ThemedText type="defaultSemiBold" style={styles.featureTitle}>Technical Skills</ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">💡 Pro Tips</ThemedText>
        <ThemedView style={styles.tipsContainer}>
          <ThemedView style={styles.tipItem}>
            <IconSymbol name="lightbulb" size={20} color="#FF9800" />
            <ThemedText style={styles.tipText}>
              Complete tasks at the same time each day to build a habit
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.tipItem}>
            <IconSymbol name="flame" size={20} color="#FF5722" />
            <ThemedText style={styles.tipText}>
              Keep your streak alive - consistency beats intensity
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.tipItem}>
            <IconSymbol name="arrow.uturn.right" size={20} color="#4CAF50" />
            <ThemedText style={styles.tipText}>
              Don&apos;t worry if you miss a day - just pick up where you left off
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroContainer: {
    gap: 12,
    paddingVertical: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    opacity: 0.8,
    textAlign: 'center',
  },
  heroDescription: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 20,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  howItWorksContainer: {
    gap: 15,
    paddingVertical: 10,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.light.tint,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
    fontSize: 12,
  },
  stepText: {
    flex: 1,
    lineHeight: 22,
  },
  sampleContainer: {
    gap: 12,
    paddingVertical: 10,
  },
  sampleCard: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    gap: 8,
  },
  sampleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sampleDay: {
    color: Colors.light.tint,
  },
  difficultyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  sampleTitle: {
    fontSize: 16,
  },
  sampleDescription: {
    fontSize: 13,
    opacity: 0.7,
  },
  ctaContainer: {
    paddingVertical: 20,
    alignItems: 'center',
    gap: 12,
  },
  ctaButton: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.light.tint,
    alignItems: 'center',
    width: '100%',
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  ctaSubtitle: {
    fontSize: 13,
    opacity: 0.6,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    paddingVertical: 10,
  },
  featureItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    gap: 8,
  },
  featureTitle: {
    fontSize: 13,
    textAlign: 'center',
  },
  tipsContainer: {
    gap: 12,
    paddingVertical: 10,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});