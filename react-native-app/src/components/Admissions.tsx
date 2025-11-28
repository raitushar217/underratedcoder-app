import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { WebView } from 'react-native-webview';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Admissions'>;

const { width } = Dimensions.get('window');

export const Admissions: React.FC<Props> = ({ navigation }) => {
  const courses = [
    {
      title: 'B.Tech Programs',
      features: [
        'AI & Machine Learning specialization',
        'Industry partnerships',
        'Research opportunities',
      ],
    },
    {
      title: 'MBA Programs',
      features: [
        'Executive MBA options',
        'International exposure',
        'Entrepreneurship focus',
      ],
    },
    {
      title: 'BBA/BCA Programs',
      features: [
        'Practical skill development',
        'Industry certifications',
        'Internship placements',
      ],
    },
    {
      title: 'Law Programs',
      features: [
        'Top-tier faculty',
        'Moot court experience',
        'Legal aid clinics',
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>College Admissions</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>Apply for College Admissions</Text>
            <Text style={styles.subtitle}>
              Join top colleges through our guided admission process
            </Text>
          </View>

          {/* Application Form */}
          <View style={styles.formSection}>
            <View style={styles.formHeader}>
              <Icon name="file-text" size={28} color={colors.yellow[400]} />
              <Text style={styles.formTitle}>Application Form</Text>
            </View>
            
            <View style={styles.webViewContainer}>
              <WebView
                source={{ 
                  uri: 'https://docs.google.com/forms/d/e/1FAIpQLSdZBwGq0hROEtmIIRvYR_h0-0NQd-eVvHOLOTdE0QLd7NRBQg/viewform?embedded=true'
                }}
                style={styles.webView}
                startInLoadingState={true}
                scalesPageToFit={true}
                javaScriptEnabled={true}
                domStorageEnabled={true}
              />
            </View>
          </View>

          {/* Why Choose Section */}
          <View style={styles.whyChooseSection}>
            <Text style={styles.sectionTitle}>Why Choose Our Partner Colleges?</Text>
            
            <View style={styles.coursesList}>
              {courses.map((course, index) => (
                <View key={index} style={styles.courseCard}>
                  <Text style={styles.courseTitle}>{course.title}</Text>
                  <View style={styles.featuresList}>
                    {course.features.map((feature, featureIndex) => (
                      <View key={featureIndex} style={styles.feature}>
                        <Icon name="check-circle" size={20} color={colors.yellow[400]} />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* CTA Section */}
          <View style={styles.ctaSection}>
            <View style={styles.ctaCard}>
              <Icon name="award" size={40} color={colors.black} />
              <Text style={styles.ctaTitle}>Start Your Journey Today</Text>
              <Text style={styles.ctaDescription}>
                Get personalized guidance from our expert counselors
              </Text>
              <View style={styles.ctaStats}>
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>500+</Text>
                  <Text style={styles.statLabel}>Students Placed</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>50+</Text>
                  <Text style={styles.statLabel}>Partner Colleges</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Additional Info */}
          <View style={styles.infoSection}>
            <View style={styles.infoCard}>
              <Icon name="phone" size={24} color={colors.yellow[400]} />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Need Help?</Text>
                <Text style={styles.infoText}>
                  Our counselors are available to answer your questions
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Icon name="clock" size={24} color={colors.yellow[400]} />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Application Deadline</Text>
                <Text style={styles.infoText}>
                  Rolling admissions - Apply anytime
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Icon name="book-open" size={24} color={colors.yellow[400]} />
              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>Scholarship Available</Text>
                <Text style={styles.infoText}>
                  Merit-based scholarships up to 100% tuition
                </Text>
              </View>
            </View>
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
  titleSection: {
    marginBottom: spacing['4xl'],
  },
  mainTitle: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.lg,
  },
  subtitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    lineHeight: fontSize.xl * 1.5,
  },
  formSection: {
    marginBottom: spacing['6xl'],
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  formTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  webViewContainer: {
    height: 500,
    backgroundColor: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius['2xl'],
    overflow: 'hidden',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  whyChooseSection: {
    marginBottom: spacing['6xl'],
  },
  sectionTitle: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing['3xl'],
  },
  coursesList: {
    gap: spacing['2xl'],
  },
  courseCard: {
    backgroundColor: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius['2xl'],
    padding: spacing['3xl'],
  },
  courseTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.white,
    marginBottom: spacing.xl,
  },
  featuresList: {
    gap: spacing.lg,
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
  ctaSection: {
    marginBottom: spacing['6xl'],
  },
  ctaCard: {
    backgroundColor: colors.yellow[400],
    borderRadius: borderRadius['3xl'],
    padding: spacing['4xl'],
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.black,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  ctaDescription: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.gray[900],
    marginBottom: spacing['3xl'],
    textAlign: 'center',
  },
  ctaStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing['3xl'],
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.black,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.gray[900],
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: colors.gray[900],
  },
  infoSection: {
    gap: spacing.xl,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xl,
    backgroundColor: colors.gray[900],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  infoText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    lineHeight: fontSize.base * 1.5,
  },
});
