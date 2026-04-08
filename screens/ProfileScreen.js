import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  const [cryptoLinked, setCryptoLinked] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.subtitle}>Profil</Text>
        <Text style={styles.title}>Votre identité financière</Text>

        <View style={styles.avatarCard}>
          <View style={styles.avatarOuter}>
            <View style={styles.avatarMiddle}>
              <View style={styles.avatarInner}>
                <Text style={styles.avatarEmoji}>🧑‍💻</Text>
              </View>
            </View>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={styles.username}>Paola (exemple)</Text>
            <Text style={styles.level}>Niveau 3 · Exploratrice financière</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.badge, styles.badgePrimary]}>
            <Text style={styles.badgeLabel}>Tenue</Text>
            <Text style={styles.badgeValue}>Casual minimal</Text>
          </View>
          <View style={[styles.badge, styles.badgeSecondary]}>
            <Text style={styles.badgeLabel}>Style</Text>
            <Text style={styles.badgeValue}>Jaune & rose</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connexion crypto</Text>
          <View style={styles.cryptoStatusRow}>
            <Text style={styles.cryptoStatusLabel}>Statut</Text>
            <Text style={[styles.cryptoStatusValue, cryptoLinked ? styles.cryptoLinked : styles.cryptoUnlinked]}>
              {cryptoLinked ? 'Compte lié (démo)' : 'Non lié'}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setCryptoLinked((v) => !v)}
            activeOpacity={0.85}
            style={[
              styles.linkButton,
              { backgroundColor: cryptoLinked ? '#0D0A1A' : '#FFC857', borderColor: '#FFC857' },
            ]}
          >
            <Text style={[styles.linkButtonText, cryptoLinked && styles.linkButtonTextSecondary]}>
              {cryptoLinked ? 'Déconnecter (démo)' : 'Lier mon compte crypto (démo)'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.helperText}>
            Démo UI uniquement : aucune transaction ni API pour l’instant.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Résumé</Text>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Leçons vues</Text>
            <Text style={styles.summaryValue}>12</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Tests complétés</Text>
            <Text style={styles.summaryValue}>4</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Série max</Text>
            <Text style={styles.summaryValue}>9 jours</Text>
          </View>
        </View>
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
  avatarCard: {
    backgroundColor: '#0D0A1A',
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6FAE',
    marginBottom: 24,
  },
  avatarOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1F1B2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarMiddle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFC857',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#05030A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarEmoji: {
    fontSize: 26,
  },
  avatarInfo: {
    marginLeft: 16,
  },
  username: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  level: {
    color: '#C3BFD9',
    fontSize: 13,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  badge: {
    flex: 1,
    borderRadius: 18,
    padding: 14,
  },
  badgePrimary: {
    backgroundColor: '#FFC857',
  },
  badgeSecondary: {
    backgroundColor: '#FF6FAE',
  },
  badgeLabel: {
    color: '#05030A',
    fontSize: 12,
    marginBottom: 4,
  },
  badgeValue: {
    color: '#05030A',
    fontSize: 14,
    fontWeight: '700',
  },
  section: {
    backgroundColor: '#0D0A1A',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1F1B2E',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  cryptoStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cryptoStatusLabel: {
    color: '#C3BFD9',
    fontSize: 13,
    fontWeight: '600',
  },
  cryptoStatusValue: {
    fontSize: 13,
    fontWeight: '800',
  },
  cryptoLinked: {
    color: '#FFC857',
  },
  cryptoUnlinked: {
    color: '#FF6FAE',
  },
  linkButton: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  linkButtonText: {
    color: '#05030A',
    fontSize: 13,
    fontWeight: '900',
  },
  linkButtonTextSecondary: {
    color: '#FFC857',
  },
  helperText: {
    color: '#C3BFD9',
    fontSize: 12,
    lineHeight: 18,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryLabel: {
    color: '#C3BFD9',
    fontSize: 13,
  },
  summaryValue: {
    color: '#FFC857',
    fontSize: 13,
    fontWeight: '700',
  },
});

