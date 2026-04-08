import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export default function StreakChallengeScreen() {
  // Démo interface uniquement : on allume/éteint les jours au toucher.
  const [activeDayIndices, setActiveDayIndices] = useState([0, 1, 3, 4, 6]);

  const streakDays = useMemo(() => activeDayIndices.length, [activeDayIndices]);

  const toggleDay = (idx) => {
    setActiveDayIndices((prev) =>
      prev.includes(idx) ? prev.filter((d) => d !== idx) : [...prev, idx]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.subtitle}>Défi de série</Text>
        <Text style={styles.title}>Ne cassez pas la flamme</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeFlame}>🔥</Text>
          <View>
            <Text style={styles.badgeLabel}>Série actuelle</Text>
            <Text style={styles.badgeValue}>{streakDays} jours</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Calendrier</Text>

        <View style={styles.calendar}>
          {days.map((d, idx) => {
            const isActive = activeDayIndices.includes(idx);
            return (
              <TouchableOpacity
                key={`${d}_${idx}`}
                activeOpacity={0.85}
                onPress={() => toggleDay(idx)}
                style={styles.dayCol}
              >
                <Text style={[styles.dayLabel, isActive && { color: '#FFFFFF' }]}>{d}</Text>
                <View
                  style={[
                    styles.dayCircle,
                    isActive ? styles.dayCircleActive : styles.dayCircleInactive,
                  ]}
                >
                  {isActive ? <Text style={styles.dayFlame}>🔥</Text> : <View style={styles.dot} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.helperText}>
          Touchez une case pour allumer la petite flamme (démo). En vraie appli, cela serait lié à
          votre apprentissage.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05030A',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 40,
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
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#0D0A1A',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FFC857',
    marginBottom: 24,
  },
  badgeFlame: {
    fontSize: 28,
  },
  badgeLabel: {
    color: '#C3BFD9',
    fontSize: 12,
  },
  badgeValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  calendar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dayCol: {
    alignItems: 'center',
    flex: 1,
  },
  dayLabel: {
    color: '#C3BFD9',
    fontSize: 12,
    marginBottom: 6,
  },
  dayCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  dayCircleActive: {
    backgroundColor: '#FF6FAE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCircleInactive: {
    backgroundColor: '#1F1B2E',
    borderWidth: 1,
    borderColor: '#2A2541',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayFlame: {
    fontSize: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C3BFD9',
    opacity: 0.6,
  },
  helperText: {
    color: '#C3BFD9',
    fontSize: 13,
    marginTop: 8,
  },
});

