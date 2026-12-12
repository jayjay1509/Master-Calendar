import { Pressable, Text, View } from 'react-native';
import { conflicts } from '../domain/calendar';
import type { CalendarEvent } from '../domain/calendar';
import { useApp } from '../state/AppProvider';
import { styles, useUI } from './ui';

export function EventCard({ event, onPress }: { event: CalendarEvent; onPress: () => void }) {
  const { data } = useApp();
  const { colors, t } = useUI();
  const overlap = conflicts(data.events, event, event.id).length > 0;
  return <Pressable accessibilityRole="button" accessibilityLabel={`${t('editEvent')}: ${event.title}, ${event.start}–${event.end}${event.location ? `, ${event.location}` : ''}${overlap ? `, ${t('overlap')}` : ''}`}
    onPress={onPress}
    style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.line, borderLeftWidth: 5, borderLeftColor: event.color, opacity: pressed ? 0.75 : 1 }]}>
    <View style={[styles.row, { justifyContent: 'space-between' }]}><Text style={[styles.label, { color: colors.muted }]}>{event.start} — {event.end}</Text><Text style={[styles.small, { color: colors.muted }]}>{t('personal')}</Text></View>
    <Text style={{ color: colors.ink, fontSize: 23, lineHeight: 30, fontWeight: '600' }}>{event.title}</Text>
    {!!event.location && <Text style={[styles.body, { color: colors.muted }]}>{event.location}</Text>}
    {overlap && <Text style={[styles.small, { color: colors.danger }]}>{t('overlap')}</Text>}
  </Pressable>;
}
