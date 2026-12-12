import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { AppState, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { MonthOverview, WeekOverview } from '../components/CalendarOverviews';
import { EventCard } from '../components/EventCard';
import { Button, Heading, Notice, Page, styles, useUI } from '../components/ui';
import { addDays, isDate, localDateKey } from '../domain/calendar';
import { addMonths, isCalendarView, periodEvents, weekDates } from '../domain/views';
import type { CalendarView } from '../domain/views';
import { useApp } from '../state/AppProvider';
import { displayDate, eventCount, longDate, monthTitle, shortDay } from '../utils/format';

export default function HomeScreen() {
  const params = useLocalSearchParams<{ date?: string; view?: string }>();
  const initialDate = params.date && isDate(params.date) ? params.date : undefined;
  const initialView = isCalendarView(params.view) ? params.view : 'day';
  return <CalendarScreen key={`${initialDate ?? 'today'}:${initialView}`} initialDate={initialDate} initialView={initialView} />;
}

function CalendarScreen({ initialDate, initialView }: { initialDate?: string; initialView: CalendarView }) {
  const router = useRouter();
  const { data } = useApp();
  const { colors, preferences, t } = useUI();
  const { width, fontScale } = useWindowDimensions();
  const compactTabs = width < 480 || fontScale > 1.2;
  const [today, setToday] = useState(localDateKey());
  const [selected, setSelected] = useState(initialDate ?? today);
  const [view, setView] = useState<CalendarView>(initialView);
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

  const period = periodEvents(data.events, view, selected, today);
  const visible = view === 'month' ? period.filter((event) => event.date === selected) : period;
  const week = weekDates(selected);
  const relative = selected === today ? t('today') : selected === addDays(today, 1) ? t('tomorrow') : selected === addDays(today, 2) ? t('afterTomorrow') : longDate(selected, preferences.language);
  const periodTitle = view === 'month' ? monthTitle(selected, preferences.language) : view === 'week' ? `${displayDate(week[0], preferences)} – ${displayDate(week[week.length - 1], preferences)}` : relative;
  const previousLabel = view === 'week' ? 'previousWeek' : view === 'month' ? 'previousMonth' : 'previous';
  const nextLabel = view === 'week' ? 'nextWeek' : view === 'month' ? 'nextMonth' : 'next';
  const counts = new Map<string, number>();
  for (const event of data.events) counts.set(event.date, (counts.get(event.date) ?? 0) + 1);

  function move(direction: number) {
    setSelected(view === 'month' ? addMonths(selected, direction) : addDays(selected, direction * (view === 'week' ? 7 : 1)));
  }
  function openDay(date: string) { setSelected(date); setView('day'); setChoosing(false); }

  return <Page>
    <View style={[styles.row, { justifyContent: 'space-between' }]}>
      <Text style={{ color: colors.accent, fontSize: 27, letterSpacing: -1, fontWeight: '800' }}>LifeFlow<Text style={{ color: colors.muted }}> ·</Text></Text>
      <Button secondary label={t('settings')} onPress={() => router.push('/settings')} />
    </View>
    <View style={{ gap: 8 }}><Text style={[styles.body, { color: colors.muted }]}>{t('tagline')}</Text><Heading>{t('home')}</Heading></View>
    <View style={[styles.row, { backgroundColor: colors.soft, borderRadius: 18, padding: 5, gap: 5 }]}>
      {(['day', 'week', 'month', 'agenda'] as const).map((mode) => <Pressable key={mode} accessibilityRole="tab" accessibilityState={{ selected: mode === view }} onPress={() => { setView(mode); setChoosing(false); }}
        style={{ flexGrow: 1, flexBasis: compactTabs ? '45%' : '20%', minHeight: 50, justifyContent: 'center', alignItems: 'center', padding: 12, borderRadius: 14, backgroundColor: mode === view ? colors.surface : 'transparent' }}>
        <Text style={[styles.label, { color: colors.ink }]}>{t(mode)}</Text>
      </Pressable>)}
    </View>
    {view !== 'agenda' ? <>
      <View style={[styles.row, { flexWrap: 'nowrap' }]}>
        <Button secondary label="‹" accessibilityLabel={t(previousLabel)} onPress={() => move(-1)} />
        <View style={{ flex: 1, gap: 5 }}><Text accessibilityRole="header" style={[styles.label, { color: colors.ink, textAlign: 'center' }]}>{periodTitle}</Text>
          <Text style={[styles.small, { color: colors.muted, textAlign: 'center' }]}>{view === 'day' ? displayDate(selected, preferences) : eventCount(period.length, preferences.language)}</Text>
        </View>
        <Button secondary label="›" accessibilityLabel={t(nextLabel)} onPress={() => move(1)} />
      </View>
      {view === 'day' && <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingVertical: 4 }}>
        {Array.from({ length: 7 }, (_, index) => addDays(selected, index - 2)).map((date) => {
          const active = date === selected;
          const count = counts.get(date) ?? 0;
          return <Pressable key={date} accessibilityRole="button" accessibilityLabel={`${longDate(date, preferences.language)}, ${eventCount(count, preferences.language)}`} accessibilityState={{ selected: active }} onPress={() => setSelected(date)}
            style={{ minWidth: 68, minHeight: 94, padding: 12, borderRadius: 20, gap: 6, alignItems: 'center', backgroundColor: active ? colors.accent : colors.surface, borderWidth: 1, borderColor: colors.line }}>
            <Text style={[styles.small, { color: active ? colors.onAccent : colors.muted }]}>{shortDay(date, preferences.language)}</Text>
            <Text style={{ fontSize: 24, fontWeight: '700', color: active ? colors.onAccent : colors.ink }}>{Number(date.slice(-2))}</Text>
            <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: count ? active ? colors.onAccent : colors.accent : 'transparent' }} />
          </Pressable>;
        })}
      </ScrollView>}
      <View style={styles.row}>
        <Button secondary label={t(view === 'week' ? 'thisWeek' : view === 'month' ? 'thisMonth' : 'today')} onPress={() => setSelected(today)} />
        <Button secondary label={t('chooseDate')} onPress={() => { setDateInput(selected); setDateError(false); setChoosing(!choosing); }} />
      </View>
      {choosing && <View style={{ gap: 12 }}>
        <Text style={[styles.label, { color: colors.ink }]}>{t('date')} · {t('dateHint')}</Text>
        <TextInput accessibilityLabel={`${t('date')} ${t('dateHint')}`} value={dateInput} onChangeText={setDateInput} placeholder="2026-12-12" placeholderTextColor={colors.muted} autoCapitalize="none" style={[styles.field, { color: colors.ink, backgroundColor: colors.surface, borderColor: colors.line }]} />
        {dateError && <Notice error>{t('invalidDate')}</Notice>}
        <Button label={t('showDate')} onPress={() => { if (!isDate(dateInput)) { setDateError(true); return; } setSelected(dateInput); setChoosing(false); }} />
      </View>}
    </> : <Text style={[styles.body, { color: colors.muted }]}>{t('upcoming')}</Text>}
    {view === 'month' && <>
      <MonthOverview selected={selected} today={today} events={data.events} onSelect={setSelected} />
      <View style={{ gap: 6 }}>
        <Text style={[styles.small, { color: colors.muted }]}>{t('selectedDay')}</Text>
        <Text accessibilityRole="header" style={[styles.label, { color: colors.ink }]}>{longDate(selected, preferences.language)}</Text>
        <View style={{ alignSelf: 'flex-start' }}><Button secondary label={t('openDay')} onPress={() => setView('day')} /></View>
      </View>
    </>}
    <Button label={`+  ${t('add')}`} onPress={() => router.push({ pathname: '/event', params: { date: view === 'agenda' ? today : selected, view } })} />
    {view === 'week' ? <WeekOverview selected={selected} today={today} events={period} onSelect={openDay} /> : visible.length === 0 ? <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.line, paddingVertical: 32 }]}>
      <Text style={{ fontSize: 34, color: colors.accent }}>◌</Text>
      <Text accessibilityRole="header" style={{ fontSize: 24, lineHeight: 32, fontWeight: '600', color: colors.ink }}>{t(view === 'agenda' ? 'emptyAgenda' : 'empty')}</Text>
      <Text style={[styles.body, { color: colors.muted }]}>{t(view === 'agenda' ? 'emptyAgendaBody' : 'emptyBody')}</Text>
    </View> : <View style={{ gap: 14 }}>{visible.map((event, index) => <View key={event.id} style={{ gap: 14 }}>
      {view === 'agenda' && (index === 0 || visible[index - 1].date !== event.date) && <Text accessibilityRole="header" style={[styles.label, { color: colors.ink, marginTop: 8 }]}>{longDate(event.date, preferences.language)}</Text>}
      <EventCard event={event} onPress={() => router.push({ pathname: '/event', params: { id: event.id, view } })} />
    </View>)}</View>}
    <Text style={[styles.small, { color: colors.muted, textAlign: 'center' }]}>{t('localOnly')}</Text>
  </Page>;
}
