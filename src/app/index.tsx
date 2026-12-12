import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppState, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Button, Heading, Notice, Page, styles, useUI } from '../components/ui';
import { addDays, conflicts, isDate, localDateKey, sortEvents } from '../domain/calendar';
import type { CalendarEvent } from '../domain/calendar';
import { useApp } from '../state/AppProvider';
import { displayDate, longDate, shortDay } from '../utils/format';

export default function HomeScreen() {
  const params = useLocalSearchParams<{ date?: string }>();
  const initialDate = params.date && isDate(params.date) ? params.date : undefined;
  return <CalendarScreen key={initialDate ?? 'today'} initialDate={initialDate} />;
}

function CalendarScreen({ initialDate }: { initialDate?: string }) {
  const router = useRouter();
  const { data } = useApp();
  const { colors, preferences, t } = useUI();
  const [today, setToday] = useState(localDateKey());
  const [selected, setSelected] = useState(initialDate ?? today);
  const [view, setView] = useState<'day' | 'agenda'>('day');
  const [choosing, setChoosing] = useState(false);
  const [dateInput, setDateInput] = useState(selected);
  const [dateError, setDateError] = useState(false);
  useEffect(() => {
    const refresh = () => {
      const next = localDateKey();
      setSelected((current) => current === today ? next : current);
      setToday(next);
    };
    const listener = AppState.addEventListener('change', (state) => { if (state === 'active') refresh(); });
    const interval = setInterval(refresh, 60_000);
    return () => { listener.remove(); clearInterval(interval); };
  }, [today]);
  const visible = sortEvents(data.events).filter((event) => view === 'day' ? event.date === selected : event.date >= today);
  const relative = selected === today ? t('today') : selected === addDays(today, 1) ? t('tomorrow') : selected === addDays(today, 2) ? t('afterTomorrow') : displayDate(selected, preferences);

  function eventCard(event: CalendarEvent) {
    const overlap = conflicts(data.events, event, event.id).length > 0;
    return <Pressable key={event.id} accessibilityRole="button" accessibilityLabel={`${t('editEvent')}: ${event.title}, ${event.start}–${event.end}${event.location ? `, ${event.location}` : ''}${overlap ? `, ${t('overlap')}` : ''}`}
      onPress={() => router.push({ pathname: '/event', params: { id: event.id } })}
      style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.line, borderLeftWidth: 5, borderLeftColor: event.color, opacity: pressed ? 0.75 : 1 }]}>
      <View style={[styles.row, { justifyContent: 'space-between' }]}><Text style={[styles.label, { color: colors.muted }]}>{event.start} — {event.end}</Text><Text style={[styles.small, { color: colors.muted }]}>{t('personal')}</Text></View>
      <Text style={{ color: colors.ink, fontSize: 23, lineHeight: 30, fontWeight: '600' }}>{event.title}</Text>
      {!!event.location && <Text style={[styles.body, { color: colors.muted }]}>{event.location}</Text>}
      {overlap && <Text style={[styles.small, { color: colors.danger }]}>{t('overlap')}</Text>}
    </Pressable>;
  }

  return <Page>
    <View style={[styles.row, { justifyContent: 'space-between' }]}>
      <Text style={{ color: colors.accent, fontSize: 27, letterSpacing: -1, fontWeight: '800' }}>LifeFlow<Text style={{ color: colors.muted }}> ·</Text></Text>
      <Button secondary label={t('settings')} onPress={() => router.push('/settings')} />
    </View>
    <View style={{ gap: 8 }}><Text style={[styles.body, { color: colors.muted }]}>{t('tagline')}</Text><Heading>{t('home')}</Heading></View>
    <View style={[styles.row, { backgroundColor: colors.soft, borderRadius: 18, padding: 5, flexWrap: 'nowrap' }]}>
      {(['day', 'agenda'] as const).map((mode) => <Pressable key={mode} accessibilityRole="tab" accessibilityState={{ selected: mode === view }} onPress={() => setView(mode)}
        style={{ flex: 1, minHeight: 50, justifyContent: 'center', alignItems: 'center', padding: 12, borderRadius: 14, backgroundColor: mode === view ? colors.surface : 'transparent' }}>
        <Text style={[styles.label, { color: colors.ink }]}>{t(mode)}</Text>
      </Pressable>)}
    </View>
    {view === 'day' ? <>
      <View style={[styles.row, { justifyContent: 'space-between' }]}>
        <Button secondary label="‹" accessibilityLabel={t('previous')} onPress={() => setSelected(addDays(selected, -1))} />
        <View style={{ flex: 1, gap: 4 }}><Text style={[styles.label, { color: colors.ink, textAlign: 'center' }]}>{relative}</Text><Text style={[styles.small, { color: colors.muted, textAlign: 'center' }]}>{displayDate(selected, preferences)}</Text></View>
        <Button secondary label="›" accessibilityLabel={t('next')} onPress={() => setSelected(addDays(selected, 1))} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 4 }}>
        {Array.from({ length: 7 }, (_, index) => addDays(selected, index - 2)).map((date) => {
          const active = date === selected;
          const hasEvents = data.events.some((event) => event.date === date);
          return <Pressable key={date} accessibilityRole="button" accessibilityLabel={`${longDate(date, preferences.language)}${hasEvents ? ' •' : ''}`} accessibilityState={{ selected: active }} onPress={() => setSelected(date)}
            style={{ minWidth: 68, minHeight: 94, padding: 12, borderRadius: 20, gap: 6, alignItems: 'center', backgroundColor: active ? colors.accent : colors.surface, borderWidth: 1, borderColor: colors.line }}>
            <Text style={[styles.small, { color: active ? colors.onAccent : colors.muted }]}>{shortDay(date, preferences.language)}</Text>
            <Text style={{ fontSize: 24, fontWeight: '700', color: active ? colors.onAccent : colors.ink }}>{Number(date.slice(-2))}</Text>
            <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: hasEvents ? active ? colors.onAccent : colors.accent : 'transparent' }} />
          </Pressable>;
        })}
      </ScrollView>
      <View style={styles.row}>
        <Button secondary label={t('today')} onPress={() => setSelected(today)} />
        <Button secondary label={t('chooseDate')} onPress={() => { setDateInput(selected); setDateError(false); setChoosing(!choosing); }} />
      </View>
      {choosing && <View style={{ gap: 12 }}>
        <Text style={[styles.label, { color: colors.ink }]}>{t('date')} · {t('dateHint')}</Text>
        <TextInput accessibilityLabel={`${t('date')} ${t('dateHint')}`} value={dateInput} onChangeText={setDateInput} placeholder="2026-12-12" placeholderTextColor={colors.muted} autoCapitalize="none" style={[styles.field, { color: colors.ink, backgroundColor: colors.surface, borderColor: colors.line }]} />
        {dateError && <Notice error>{t('invalidDate')}</Notice>}
        <Button label={t('showDate')} onPress={() => { if (!isDate(dateInput)) { setDateError(true); return; } setSelected(dateInput); setChoosing(false); }} />
      </View>}
    </> : <Text style={[styles.body, { color: colors.muted }]}>{t('upcoming')}</Text>}
    <Button label={`+  ${t('add')}`} onPress={() => router.push({ pathname: '/event', params: { date: view === 'day' ? selected : today } })} />
    {visible.length === 0 ? <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.line, paddingVertical: 32 }]}>
      <Text style={{ fontSize: 34, color: colors.accent }}>◌</Text>
      <Text accessibilityRole="header" style={{ fontSize: 24, lineHeight: 32, fontWeight: '600', color: colors.ink }}>{t(view === 'day' ? 'empty' : 'emptyAgenda')}</Text>
      <Text style={[styles.body, { color: colors.muted }]}>{t(view === 'day' ? 'emptyBody' : 'emptyAgendaBody')}</Text>
    </View> : <View style={{ gap: 14 }}>{visible.map((event, index) => <View key={event.id} style={{ gap: 14 }}>
      {view === 'agenda' && (index === 0 || visible[index - 1].date !== event.date) && <Text accessibilityRole="header" style={[styles.label, { color: colors.ink, marginTop: 8 }]}>{longDate(event.date, preferences.language)}</Text>}
      {eventCard(event)}
    </View>)}</View>}
    <Text style={[styles.small, { color: colors.muted, textAlign: 'center' }]}>{t('localOnly')}</Text>
  </Page>;
}
