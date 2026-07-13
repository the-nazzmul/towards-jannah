import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { Card } from '@/components/ui/Card';
import { spacing } from '@/theme';

type WorshipItem = {
  title: string;
  description: string;
  route?: string;
  comingSoon?: boolean;
};

export default function WorshipScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const items: WorshipItem[] = [
    {
      title: t('worship.quran'),
      description: t('worship.quranDesc'),
      comingSoon: true,
    },
    {
      title: t('worship.tafsir'),
      description: t('worship.tafsirDesc'),
      comingSoon: true,
    },
    {
      title: t('worship.hisnul'),
      description: t('worship.hisnulDesc'),
      comingSoon: true,
    },
    {
      title: t('worship.qibla'),
      description: t('worship.qiblaDesc'),
      route: '/qibla',
    },
    {
      title: t('worship.specialReminders'),
      description: t('worship.specialRemindersDesc'),
      comingSoon: true,
    },
  ];

  return (
    <Screen scroll>
      <Text variant="title">{t('worship.title')}</Text>

      {items.map((item) => (
        <Pressable
          key={item.title}
          disabled={item.comingSoon}
          onPress={() => item.route && router.push(item.route)}
        >
          <Card elevated={!item.comingSoon}>
            <Text variant="subtitle">{item.title}</Text>
            <Text variant="caption" muted style={styles.desc}>
              {item.description}
            </Text>
            {item.comingSoon && (
              <Text variant="caption" accent>
                {t('worship.comingSoon')}
              </Text>
            )}
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  desc: { marginTop: spacing.xs, marginBottom: spacing.xs },
});
