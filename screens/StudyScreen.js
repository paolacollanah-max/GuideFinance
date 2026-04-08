import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const cards = [
  {
    id: 'budget',
    title: 'Le budget 50/30/20',
    tag: 'Fondamentaux',
    body: 'Répartissez vos revenus entre besoins, envies et épargne.',
  },
  {
    id: 'debt',
    title: 'Dettes : bonnes vs mauvaises',
    tag: 'Dette',
    body: 'Repérez les dettes qui vous rapprochent de vos objectifs (et celles qui vous freinent).',
  },
  {
    id: 'emergency',
    title: "Fonds d’urgence",
    tag: 'Épargne',
    body: 'Pourquoi 3 à 6 mois de dépenses donnent de la stabilité à long terme.',
  },
  {
    id: 'savingGoals',
    title: 'Épargne : objectifs et rythme',
    tag: 'Plan',
    body: 'Transformez “j’épargne plus tard” en un plan simple et régulier.',
  },
];

export default function StudyScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>Session du jour</Text>
      <Text style={styles.title}>Modèle d’étude</Text>

      <View style={styles.sessionCard}>
        <View style={styles.sessionHeader}>
          <Text style={styles.sessionTag}>Durée conseillée</Text>
          <Text style={styles.sessionTime}>15 min</Text>
        </View>
        <Text style={styles.sessionTitle}>Parcours rapide pour démarrer</Text>
        <Text style={styles.sessionText}>
          Parcourez ces fiches pour comprendre les bases de vos finances personnelles (démo).
        </Text>

        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>Progression</Text>
          <Text style={styles.progressValue}>2 / {cards.length} fiches</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Fiches d’apprentissage</Text>

      {cards.map((card, index) => (
        <View key={card.id} style={[styles.card, index === 0 && styles.cardHighlighted]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIndex}>
              {index + 1}
              <Text style={styles.cardIndexTotal}> / {cards.length}</Text>
            </Text>
            <Text style={styles.cardTag}>{card.tag}</Text>
          </View>
          <Text style={styles.cardTitle}>{card.title}</Text>
          <Text style={styles.cardBody}>{card.body}</Text>
        </View>
      ))}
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
  sessionCard: {
    backgroundColor: '#0D0A1A',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FF6FAE',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionTag: {
    color: '#C3BFD9',
    fontSize: 12,
  },
  sessionTime: {
    color: '#FFC857',
    fontSize: 12,
    fontWeight: '700',
  },
  sessionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  sessionText: {
    color: '#C3BFD9',
    fontSize: 14,
  },
  progressRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1F1B2E',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    color: '#C3BFD9',
    fontSize: 12,
    fontWeight: '600',
  },
  progressValue: {
    color: '#FFC857',
    fontSize: 12,
    fontWeight: '800',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#0D0A1A',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1F1B2E',
  },
  cardHighlighted: {
    borderColor: '#FFC857',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIndex: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  cardIndexTotal: {
    color: '#C3BFD9',
    fontWeight: '400',
  },
  cardTag: {
    color: '#FF6FAE',
    fontSize: 12,
    fontWeight: '600',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardBody: {
    color: '#C3BFD9',
    fontSize: 13,
  },
});

