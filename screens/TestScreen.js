import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const quizzes = [
  { id: 't1', title: 'Qu’est-ce qu’un budget ?', difficulty: 'Facile' },
  { id: 't2', title: 'Quelle part pour l’épargne ?', difficulty: 'Moyen' },
  { id: 't3', title: 'Inflation & pouvoir d’achat', difficulty: 'Moyen' },
];

export default function TestScreen() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>Mode test</Text>
      <Text style={styles.title}>Quiz avec 3 vies</Text>

      <View style={styles.livesCard}>
        <View style={styles.livesRow}>
          <Text style={styles.livesLabel}>Vies restantes</Text>
          <View style={styles.heartsRow}>
            <Text style={styles.heart}>❤</Text>
            <Text style={styles.heart}>❤</Text>
            <Text style={styles.heart}>❤</Text>
          </View>
        </View>
        <Text style={styles.livesText}>
          Démo UI : tu perds une vie à chaque mauvaise réponse. Ici, on simule seulement le
          déroulé.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>{activeQuiz ? 'Question (démo)' : 'Quiz à venir'}</Text>

      {activeQuiz ? (
        <View style={styles.demoBox}>
          <Text style={styles.demoTitle}>{activeQuiz.title}</Text>
          <Text style={styles.demoText}>Question à venir… (interface uniquement)</Text>
          <TouchableOpacity
            onPress={() => setActiveQuiz(null)}
            activeOpacity={0.85}
            style={[styles.startButton, styles.startButtonSecondary]}
          >
            <Text style={[styles.startButtonText, styles.startButtonTextSecondary]}>Revenir</Text>
          </TouchableOpacity>
        </View>
      ) : (
        quizzes.map((q, index) => (
          <View key={q.id} style={styles.questionCard}>
            <View style={styles.questionHeader}>
              <Text style={styles.questionIndex}>Quiz {index + 1}</Text>
              <Text style={styles.questionDifficulty}>{q.difficulty}</Text>
            </View>
            <Text style={styles.questionTitle}>{q.title}</Text>

            <View style={styles.quizFooter}>
              <View style={styles.viesPill}>
                <Text style={styles.viesPillText}>3 vies</Text>
              </View>
              <TouchableOpacity
                onPress={() => setActiveQuiz(q)}
                activeOpacity={0.85}
                style={styles.startButton}
              >
                <Text style={styles.startButtonText}>Démarrer (démo)</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05030A',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 32,
  },
  subtitle: {
    color: '#FFC857',
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '600',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  livesCard: {
    backgroundColor: '#0D0A1A',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FF6FAE',
  },
  livesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  livesLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  heartsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  heart: {
    fontSize: 20,
    color: '#FF6FAE',
  },
  heartEmpty: {
    opacity: 0.3,
  },
  livesText: {
    color: '#C3BFD9',
    fontSize: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  questionCard: {
    backgroundColor: '#0D0A1A',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1F1B2E',
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  questionIndex: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  questionDifficulty: {
    color: '#FFC857',
    fontSize: 12,
    fontWeight: '600',
  },
  questionTitle: {
    color: '#C3BFD9',
    fontSize: 14,
  },
  quizFooter: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viesPill: {
    backgroundColor: '#1F1B2E',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2A2541',
  },
  viesPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  startButton: {
    backgroundColor: '#FFC857',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  startButtonSecondary: {
    backgroundColor: '#0D0A1A',
    borderWidth: 1,
    borderColor: '#FFC857',
  },
  startButtonText: {
    color: '#05030A',
    fontSize: 13,
    fontWeight: '900',
  },
  startButtonTextSecondary: {
    color: '#FFC857',
  },
  demoBox: {
    backgroundColor: '#0D0A1A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FF6FAE',
    padding: 16,
  },
  demoTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  demoText: {
    color: '#C3BFD9',
    fontSize: 13,
    marginBottom: 12,
  },
});

