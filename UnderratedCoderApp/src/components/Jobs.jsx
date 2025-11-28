import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { useTheme } from '../context/ThemeContext';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Jobs'>;

export const Jobs: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const handleLinkPress = (url: string) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Jobs & Internships</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Internship Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="briefcase" size={32} color={colors.yellow[400]} />
              <Text style={[styles.sectionTitle, { color: theme.text }]}>Internship</Text>
            </View>

            {/* Tech Card */}
            <View style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={styles.cardHeader}>
                <Icon name="code" size={28} color={colors.yellow[400]} />
                <Text style={[styles.cardTitle, { color: theme.text }]}>Tech</Text>
              </View>
              
              <View style={styles.featureList}>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={[styles.featureText, { color: theme.textSecondary }]}>Hands-on experience with real projects</Text>
                </View>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={[styles.featureText, { color: theme.textSecondary }]}>Mentorship from industry professionals</Text>
                </View>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={[styles.featureText, { color: theme.textSecondary }]}>Certificate of completion</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.applyButton}
                onPress={() => handleLinkPress('https://forms.gle/tech-internship')}
              >
                <Text style={styles.applyButtonText}>Apply Now</Text>
                <Icon name="external-link" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            {/* Non-Tech Card */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Icon name="users" size={28} color={colors.yellow[400]} />
                <Text style={styles.cardTitle}>Non-Tech</Text>
              </View>
              
              <View style={styles.featureList}>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={styles.featureText}>Marketing & Business Development</Text>
                </View>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={styles.featureText}>Content Creation & Social Media</Text>
                </View>
                <View style={styles.feature}>
                  <Icon name="check" size={20} color={colors.yellow[400]} />
                  <Text style={styles.featureText}>Flexible working hours</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.applyButton}
                onPress={() => handleLinkPress('https://forms.gle/non-tech-internship')}
              >
                <Text style={styles.applyButtonText}>Apply Now</Text>
                <Icon name="external-link" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Job Referral Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="briefcase" size={32} color={colors.yellow[400]} />
              <Text style={styles.sectionTitle}>Job Referral Program</Text>
            </View>

            <Text style={styles.description}>
              Connect with top companies through our referral network. Get your resume in front 
              of hiring managers at leading tech companies.
            </Text>

            <View style={styles.benefitsList}>
              <View style={styles.benefit}>
                <View style={styles.benefitIcon}>
                  <Icon name="briefcase" size={24} color={colors.yellow[400]} />
                </View>
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>Direct Referrals</Text>
                  <Text style={styles.benefitDescription}>
                    Get referred by employees at top companies
                  </Text>
                </View>
              </View>

              <View style={styles.benefit}>
                <View style={styles.benefitIcon}>
                  <Icon name="send" size={24} color={colors.yellow[400]} />
                </View>
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>Fast-Track Process</Text>
                  <Text style={styles.benefitDescription}>
                    Skip the initial screening rounds
                  </Text>
                </View>
              </View>

              <View style={styles.benefit}>
                <View style={styles.benefitIcon}>
                  <Icon name="file-text" size={24} color={colors.yellow[400]} />
                </View>
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>Resume Review</Text>
                  <Text style={styles.benefitDescription}>
                    Get expert feedback on your resume
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => handleLinkPress('https://forms.gle/job-referral')}
            >
              <Text style={styles.primaryButtonText}>Request Referral</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  backButton: {
    padding: spacing.md,
    borderRadius: borderRadius.full,
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  placeholder: {
    width: 40,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing['2xl'],
  },
  section: {
    marginBottom: spacing['6xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
  },
  description: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    lineHeight: fontSize.lg * 1.6,
    marginBottom: spacing['3xl'],
  },
  card: {
    backgroundColor: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius['3xl'],
    padding: spacing['3xl'],
    marginBottom: spacing['2xl'],
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  cardTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
  },
  featureList: {
    gap: spacing.lg,
    marginBottom: spacing['3xl'],
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  featureText: {
    flex: 1,
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[300],
    lineHeight: fontSize.base * 1.5,
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    backgroundColor: colors.yellow[400],
    paddingVertical: spacing.lg,
    borderRadius: borderRadius['2xl'],
    minHeight: 56,
  },
  applyButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.black,
  },
  benefitsList: {
    gap: spacing['2xl'],
    marginBottom: spacing['3xl'],
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xl,
    backgroundColor: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
  },
  benefitIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius['2xl'],
    backgroundColor: colors.gray[800],
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  benefitDescription: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    lineHeight: fontSize.base * 1.5,
  },
  primaryButton: {
    backgroundColor: colors.yellow[400],
    paddingVertical: spacing.lg,
    borderRadius: borderRadius['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  primaryButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.black,
  },
});
