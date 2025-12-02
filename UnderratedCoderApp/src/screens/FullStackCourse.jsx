import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { useTheme } from '../context/ThemeContext';

export const FullStackCourse = ({ navigation }) => {
  const { theme } = useTheme();

  const courseDetails = {
    title: 'Fullstack Web Development (Next.js + MERN)',
    originalPrice: '₹9,999',
    salePrice: '₹2,999',
    discount: '70% OFF',
    startDate: '8th December 2025',
    duration: '3 months',
    schedule: 'Monday - Friday',
    timing: '10pm - 11pm',
    doubtClass: 'Sat, Sun (10 PM IST)',
    validity: 'Lifetime',
  };

  const features = [
    'Web Development from Basics',
    '3 months Daily Live Class',
    '2 Industry Level Projects',
    'Resume, Interview Preparation & Job Referral',
    'Dedicated Doubt Class on Weekends',
    '3 Types of Notes on Every Language',
    'Live Class Completion Certificate',
  ];

  const technologies = [
    { name: 'HTML', image: require('../assets/images/html.png') },
    { name: 'CSS', image: require('../assets/images/css.png') },
    { name: 'Tailwind CSS', image: require('../assets/images/tailwind.png') },
    { name: 'JavaScript', image: require('../assets/images/js.png') },
    { name: 'React.js', image: require('../assets/images/react.png') },
    { name: 'Shadcn UI', image: require('../assets/images/shadcn.png') },
    { name: 'Next.js', image: require('../assets/images/nextjs.png') },
    { name: 'Node.js', image: require('../assets/images/node.png') },
    { name: 'SQL', image: require('../assets/images/sql.png') },
    { name: 'Supabase', image: require('../assets/images/supabase.png') },
    { name: 'Prisma', image: require('../assets/images/prisma.png') },
    { name: 'Portfolio (React)', image: require('../assets/images/portfolio.png') },
    { name: 'Git & GitHub', image: require('../assets/images/github.png') },
    { name: 'Vercel Deployment', image: require('../assets/images/vercel.png') },
    { name: 'Tricks & Tips', image: require('../assets/images/tips.png') },
    { name: 'Query Based Fullstack Project', image: require('../assets/images/hpt.png') },
    { name: 'Resume Making', image: require('../assets/images/resume.png') },
    { name: 'Interview Preparation', image: require('../assets/images/interview.png') },
    { name: 'Job Application Strategies', image: require('../assets/images/job.png') },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Course Details</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Course Hero */}
        <View style={styles.hero}>
          <Badge style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE + RECORDINGS</Text>
          </Badge>
          <Text style={[styles.courseTitle, { color: theme.text }]}>{courseDetails.title}</Text>
          <Text style={[styles.courseDescription, { color: theme.textSecondary }]}>
            Join our live evening classes with hands-on projects, mentorship, and interview-focused career support. Build a professional portfolio, master modern tooling, and get help with placements and internships.
          </Text>
          
          <View style={styles.ratingContainer}>
            <View style={styles.rating}>
              <Icon name="star" size={16} color={colors.yellow[400]} />
              <Text style={[styles.ratingText, { color: theme.text }]}>4.8</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: theme.cardBg }]}>
              <Text style={[styles.badgeText, { color: theme.text }]}>100+ Lectures</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: theme.cardBg }]}>
              <Text style={[styles.badgeText, { color: theme.text }]}>Hindi</Text>
            </View>
          </View>

          <Image 
            source={require('../assets/images/full-stack.png')}
            style={styles.courseImage}
            resizeMode="contain"
            onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
          />
        </View>

        {/* Pricing Card */}
        <View style={[styles.pricingCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <View style={styles.priceRow}>
            <View>
              <Text style={[styles.originalPrice, { color: theme.textSecondary }]}>{courseDetails.originalPrice}</Text>
              <Text style={[styles.salePrice, { color: theme.text }]}>{courseDetails.salePrice}</Text>
            </View>
            <Badge variant="success">
              <Text style={styles.discountText}>{courseDetails.discount}</Text>
            </Badge>
          </View>
          <Button style={styles.enrollButton}>
            Enroll Now
          </Button>
          <Text style={styles.emiText}>EMI also available</Text>
        </View>

        {/* Course Details */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Full Details (Batch 9)</Text>
          <View style={styles.detailsGrid}>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Start Date</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.startDate}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Duration</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.duration}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Class Schedule</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.schedule}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Class Timings</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.timing}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Doubt Class</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.doubtClass}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>Course Validity</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.validity}</Text>
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>What You'll Get</Text>
          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Icon name="check-circle" size={20} color={colors.yellow[400]} />
                <Text style={[styles.featureText, { color: theme.textSecondary }]}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Syllabus */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Syllabus</Text>
          <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>Technologies Covered</Text>
          
          <View style={styles.techGrid}>
            {technologies.map((tech, index) => (
              <View key={index} style={[styles.techCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <Image 
                  source={tech.image}
                  style={styles.techImage}
                  resizeMode="contain"
                  onError={(e) => console.log(`Failed to load ${tech.name} image`)}
                />
                <Text style={[styles.techName, { color: theme.text }]}>{tech.name}</Text>
              </View>
            ))}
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
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  placeholder: {
    width: 24,
  },
  hero: {
    padding: spacing['2xl'],
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: colors.yellow[400],
    marginBottom: spacing.lg,
  },
  liveBadgeText: {
    color: colors.black,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.xs,
  },
  courseTitle: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  courseDescription: {
    fontSize: fontSize.base,
    color: colors.gray[400],
    textAlign: 'center',
    lineHeight: fontSize.base * 1.6,
    marginBottom: spacing.lg,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  badge: {
    backgroundColor: colors.gray[800],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
  },
  badgeText: {
    fontSize: fontSize.xs,
    color: colors.white,
    fontWeight: fontWeight.semibold,
  },
  pricingCard: {
    backgroundColor: colors.gray[900],
    margin: spacing.lg,
    padding: spacing['2xl'],
    borderRadius: borderRadius['2xl'],
    borderWidth: 1,
    borderColor: colors.gray[800],
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  originalPrice: {
    fontSize: fontSize.lg,
    color: colors.gray[500],
    textDecorationLine: 'line-through',
  },
  salePrice: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.yellow[400],
  },
  discountText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  enrollButton: {
    marginBottom: spacing.md,
  },
  emiText: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    textAlign: 'center',
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.lg,
  },
  sectionSubtitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[300],
    marginBottom: spacing.lg,
  },
  detailsGrid: {
    gap: spacing.lg,
  },
  detailItem: {
    backgroundColor: colors.gray[900],
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.gray[800],
  },
  detailLabel: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    marginBottom: spacing.xs,
  },
  detailValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  featuresList: {
    gap: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  featureText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.gray[300],
    lineHeight: fontSize.base * 1.5,
  },
  courseImage: {
    width: '100%',
    height: 200,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    justifyContent: 'space-between',
  },
  techCard: {
    width: '30%',
    minWidth: 90,
    backgroundColor: colors.gray[900],
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.gray[800],
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  techImage: {
    width: 60,
    height: 60,
    marginBottom: spacing.md,
  },
  techName: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.white,
    textAlign: 'center',
    flexWrap: 'wrap',
  },
});
