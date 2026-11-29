/**
 * OfficeMyCasesScreen — NEW FEATURE (Lawyer)
 * --------------------------------------------
 * Matches "3. My cases" from the Office mode - Lawyer spec: a searchable
 * list of the lawyer's cases with "My cases" / "Archived" tabs, a "+" to
 * add a new case, and a delete action on archived cases. Tapping a case
 * pushes into OfficeCaseDetailScreen (Overview / Documents / Notes).
 */
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radii, shadow } from '../../../theme/theme';
import { useOfficeData } from '../../../context/OfficeDataContext';

export default function OfficeMyCasesScreen({ navigation }) {
  const { cases, deleteCase } = useOfficeData();
  const [tab, setTab] = useState('active'); // 'active' | 'archived'
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const bucket = cases.filter((c) => (tab === 'active' ? !c.archived : c.archived));
    if (!query.trim()) return bucket;
    const q = query.toLowerCase();
    return bucket.filter((c) => c.name.toLowerCase().includes(q));
  }, [cases, tab, query]);

  return (
    <View style={styles.flex}>
      <View style={styles.header}>
        {navigation && (
          <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        )}
        <Text style={styles.headerTitle}>My cases</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={colors.slate} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search cases..."
          placeholderTextColor={colors.slate}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.tabRow}>
        <Pressable
          style={[styles.tab, tab === 'active' && styles.tabActive]}
          onPress={() => setTab('active')}
        >
          <Text style={[styles.tabText, tab === 'active' && styles.tabTextActive]}>My cases</Text>
        </Pressable>
        <Pressable
          style={[styles.tab, tab === 'archived' && styles.tabActive]}
          onPress={() => setTab('archived')}
        >
          <Text style={[styles.tabText, tab === 'archived' && styles.tabTextActive]}>Archived</Text>
        </Pressable>
        <Pressable
          style={styles.addBtn}
          onPress={() => navigation && navigation.navigate('OfficeAddCase')}
        >
          <Ionicons name="add" size={20} color="#fff" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {filtered.length === 0 ? (
          <Text style={styles.emptyText}>
            {tab === 'active' ? 'No cases yet — tap + to add one.' : 'No archived cases.'}
          </Text>
        ) : (
          <View style={styles.card}>
            {filtered.map((c, i) => (
              <Pressable
                key={c.id}
                onPress={() => navigation && navigation.navigate('OfficeCaseDetail', { caseId: c.id })}
                style={[styles.caseRow, i < filtered.length - 1 && styles.rowBorder]}
              >
                <Ionicons
                  name={tab === 'archived' ? 'archive-outline' : 'briefcase-outline'}
                  size={18}
                  color={colors.officeMode}
                  style={{ marginRight: spacing(1.5) }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.caseTitle}>{c.name}</Text>
                  <Text style={styles.caseSub}>{[c.type, c.court].filter(Boolean).join(' · ')}</Text>
                </View>
                {tab === 'archived' ? (
                  <Pressable hitSlop={8} onPress={() => deleteCase(c.id)}>
                    <Ionicons name="trash-outline" size={18} color={colors.slate} />
                  </Pressable>
                ) : (
                  <Ionicons name="chevron-forward" size={16} color={colors.slate} />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(3),
    paddingTop: spacing(6),
    paddingBottom: spacing(2),
  },
  backBtn: { width: 22 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radii.pill,
    paddingHorizontal: spacing(2),
    height: 44,
    marginHorizontal: spacing(3),
    marginBottom: spacing(2),
    ...shadow.card,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.ink, marginLeft: spacing(1) },

  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing(3),
    marginBottom: spacing(2),
  },
  tab: {
    paddingVertical: spacing(1),
    paddingHorizontal: spacing(2),
    borderRadius: radii.pill,
    backgroundColor: '#EFEAE0',
    marginRight: spacing(1),
  },
  tabActive: { backgroundColor: colors.officeMode },
  tabText: { fontSize: 13, fontWeight: '700', color: colors.slate },
  tabTextActive: { color: '#fff' },
  addBtn: {
    marginLeft: 'auto',
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    backgroundColor: colors.officeMode,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scroll: { paddingHorizontal: spacing(3), paddingBottom: spacing(6) },
  emptyText: { fontSize: 13, color: colors.slate, padding: spacing(1.5), textAlign: 'center' },

  card: {
    backgroundColor: colors.card,
    borderRadius: radii.lg,
    padding: spacing(1),
    ...shadow.card,
  },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.line },
  caseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(1.5),
    paddingHorizontal: spacing(1.5),
  },
  caseTitle: { fontSize: 14, fontWeight: '700', color: colors.ink },
  caseSub: { fontSize: 12, color: colors.slate, marginTop: 2 },
});
