import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';

const QUANTA = {
  bg: '#05030A',
  panel: '#0D0A1A',
  border: '#1F1B2E',
  yellow: '#FFC857',
  pink: '#FF6FAE',
  text: '#FFFFFF',
  muted: '#C3BFD9',
};

const quizzes = [
  {
    id: 'study',
    title: 'Étudier : maîtriser les bases',
    description: 'Une session guidée avec des fiches d’apprentissage.',
    target: 'Étudier',
    color: QUANTA.yellow,
  },
  {
    id: 'test',
    title: 'Test : quiz avec 3 vies',
    description: 'Réponds aux questions sans perdre ton rythme.',
    target: 'Test',
    color: QUANTA.pink,
  },
  {
    id: 'streak',
    title: 'Défi de série : garde la flamme',
    description: 'Allume des jours sur le calendrier pour maintenir ta racha.',
    target: 'Défi de série',
    color: '#FFFFFF',
  },
  {
    id: 'profile',
    title: 'Profil : avatar et tenue',
    description: 'Personnalise ton identité financière et ton style.',
    target: 'Profil',
    color: QUANTA.yellow,
  },
];

const forumSeed = [
  {
    id: 'm1',
    author: 'Lina',
    message: 'Quel est ton meilleur conseil pour tenir un budget sur la durée ?',
    time: 'il y a 2 h',
  },
  {
    id: 'm2',
    author: 'Sam',
    message: 'Je commence par noter mes dépenses “bêtes” : ça change tout.',
    time: 'il y a 1 h',
  },
  {
    id: 'm3',
    author: 'You',
    message: 'Démo : je vais apprendre et partager mon approche !',
    time: 'maintenant',
  },
];

function ActionButton({ label, onPress, variant = 'primary', disabled = false }) {
  const bg = variant === 'secondary' ? QUANTA.pink : QUANTA.yellow;
  const fg = variant === 'secondary' ? QUANTA.bg : '#05030A';
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        { backgroundColor: bg, opacity: disabled ? 0.55 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, { color: fg }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const streakDays = 7;
  const [forumExpanded, setForumExpanded] = useState(false);
  const [forumDraft, setForumDraft] = useState('');
  const [forumMessages, setForumMessages] = useState(forumSeed);

  const [adWatched, setAdWatched] = useState(false);
  const [rewardXp, setRewardXp] = useState(0);

  const forumPreview = useMemo(() => forumMessages.slice(-2).reverse(), [forumMessages]);

  const handleSend = () => {
    const trimmed = forumDraft.trim();
    if (!trimmed) return;
    setForumMessages((prev) => [
      ...prev,
      {
        id: `m_${Date.now()}`,
        author: 'Vous',
        message: trimmed,
        time: 'maintenant',
      },
    ]);
    setForumDraft('');
  };

  const handleWatchAd = () => {
    if (adWatched) return;
    setAdWatched(true);
    setRewardXp(15);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>Bienvenue</Text>
      <Text style={styles.title}>Votre coach de finances personnelles</Text>

      <View style={styles.banner}>
        <View style={styles.bannerTag}>
          <Text style={styles.bannerTagText}>Racha : {streakDays} jours</Text>
        </View>
        <Text style={styles.bannerTitle}>Construisez votre liberté financière</Text>
        <Text style={styles.bannerText}>
          Lancez un quiz rapide, puis continuez votre session d’étude.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Quiz & raccourcis</Text>
      {quizzes.map((quiz) => (
        <TouchableOpacity
          key={quiz.id}
          style={[styles.card, { borderColor: quiz.color }]}
          activeOpacity={0.85}
          onPress={() => navigation.navigate(quiz.target)}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTag}>Quiz</Text>
            <Text style={[styles.cardPill, { backgroundColor: quiz.color }]}>{quiz.target}</Text>
          </View>
          <Text style={styles.cardTitle}>{quiz.title}</Text>
          <Text style={styles.cardDescription}>{quiz.description}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderTitle}>Forum</Text>
          <TouchableOpacity
            onPress={() => setForumExpanded((v) => !v)}
            activeOpacity={0.85}
          >
            <Text style={styles.linkText}>{forumExpanded ? 'Réduire' : 'Aperçu'}</Text>
          </TouchableOpacity>
        </View>

        {forumExpanded ? (
          <View>
            {forumMessages.map((m) => (
              <View key={m.id} style={styles.forumItem}>
                <View style={styles.forumMetaRow}>
                  <Text style={styles.forumAuthor}>{m.author}</Text>
                  <Text style={styles.forumTime}>{m.time}</Text>
                </View>
                <Text style={styles.forumMessage}>{m.message}</Text>
              </View>
            ))}

            <View style={styles.replyBox}>
              <Text style={styles.replyLabel}>Répondre (démo)</Text>
              <TextInput
                value={forumDraft}
                onChangeText={setForumDraft}
                placeholder="Écrire un message…"
                placeholderTextColor="#7E7896"
                style={styles.input}
              />
              <ActionButton
                label="Publier"
                variant="secondary"
                onPress={handleSend}
                disabled={!forumDraft.trim()}
              />
            </View>
          </View>
        ) : (
          <View>
            {forumPreview.map((m) => (
              <View key={m.id} style={styles.forumItem}>
                <View style={styles.forumMetaRow}>
                  <Text style={styles.forumAuthor}>{m.author}</Text>
                  <Text style={styles.forumTime}>{m.time}</Text>
                </View>
                <Text numberOfLines={2} style={styles.forumMessage}>
                  {m.message}
                </Text>
              </View>
            ))}
            <Text style={styles.hintText}>Démo : ouvrez l’aperçu pour écrire un message.</Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderTitle}>Publicités</Text>
          <Text style={styles.linkText}>{adWatched ? 'Déjà vu' : 'Rémunération (démo)'}</Text>
        </View>

        <View style={styles.adPanel}>
          <Text style={styles.adTitle}>Bannière démo</Text>
          <Text style={styles.adText}>
            Regarder une pub vous donne des récompenses (simulation uniquement).
          </Text>

          <View style={{ height: 12 }} />
          <ActionButton
            label={adWatched ? `Récompense : +${rewardXp} XP` : 'Voir une pub (démo)'}
            variant="primary"
            onPress={handleWatchAd}
            disabled={adWatched}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: QUANTA.bg,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 32,
  },
  subtitle: {
    color: QUANTA.pink,
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '600',
  },
  title: {
    color: QUANTA.text,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  banner: {
    backgroundColor: QUANTA.panel,
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: QUANTA.yellow,
  },
  bannerTag: {
    alignSelf: 'flex-start',
    backgroundColor: QUANTA.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  bannerTagText: {
    color: QUANTA.yellow,
    fontSize: 12,
    fontWeight: '600',
  },
  bannerTitle: {
    color: QUANTA.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  bannerText: {
    color: QUANTA.muted,
    fontSize: 14,
  },
  sectionTitle: {
    color: QUANTA.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  card: {
    backgroundColor: QUANTA.panel,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTag: {
    color: QUANTA.pink,
    fontSize: 12,
    fontWeight: '600',
  },
  cardPill: {
    color: QUANTA.bg,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  cardTitle: {
    color: QUANTA.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDescription: {
    color: QUANTA.muted,
    fontSize: 13,
  },
  section: {
    marginTop: 14,
    backgroundColor: QUANTA.panel,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: QUANTA.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeaderTitle: {
    color: QUANTA.text,
    fontSize: 16,
    fontWeight: '700',
  },
  linkText: {
    color: QUANTA.yellow,
    fontSize: 12,
    fontWeight: '700',
  },
  forumItem: {
    borderRadius: 16,
    padding: 12,
    backgroundColor: '#0B0817',
    borderWidth: 1,
    borderColor: '#1B1730',
    marginBottom: 10,
  },
  forumMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  forumAuthor: {
    color: QUANTA.yellow,
    fontSize: 13,
    fontWeight: '700',
  },
  forumTime: {
    color: QUANTA.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  forumMessage: {
    color: QUANTA.text,
    fontSize: 13,
    lineHeight: 18,
  },
  hintText: {
    color: QUANTA.muted,
    fontSize: 12,
    marginTop: 4,
  },
  replyBox: {
    marginTop: 8,
  },
  replyLabel: {
    color: QUANTA.muted,
    fontSize: 12,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: QUANTA.border,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2A2541',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: QUANTA.text,
    marginBottom: 12,
  },
  button: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '800',
  },
  adPanel: {
    backgroundColor: '#0B0817',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1B1730',
  },
  adTitle: {
    color: QUANTA.text,
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 4,
  },
  adText: {
    color: QUANTA.muted,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 8,
  },
});

