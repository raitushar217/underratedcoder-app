import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { Badge } from '../components/ui/Badge';
import { useTheme } from '../context/ThemeContext';

export const DSACourse = ({ navigation }) => {
  const { theme } = useTheme();
  const courseDetails = {
    title: 'Data Structures & Algorithms (DSA)',
    originalPrice: '₹9,999',
    salePrice: '₹2,999',
    discount: '70% OFF',
    batch: 'Batch 2',
    startDate: '8th December 2025',
    duration: '3 months',
    schedule: 'Saturday - Sunday',
    timing: '10pm - 12am',
    problems: '200+',
    validity: 'Lifetime',
  };

  const features = [
    'Programming from Basics',
    'Comprehensive DSA curriculum (200+ problems)',
    'Interview-focused training (FAANG pattern)',
    'Weekly mock interviews & coding tests',
    'Multiple language support (Java & C++)',
    'Lifetime access to recordings & materials',
    'Completion Certificate with DSA rating',
  ];

  const syllabus = [
    {
      phase: 'Phase 1: Programming Foundations',
      duration: '3 Weeks',
      topics: [
        'Introduction to Programming',
        'Input / Output Operations',
        'Data Types & Variables',
        'Operators and Expressions',
        'Conditional Statements (If-Else)',
        'Loops (For, While)',
        'Functions and Methods',
        'Arrays & Strings Fundamentals',
        'Solving Basic Pattern Problems',
      ],
    },
    {
      phase: 'Phase 2: OOP & Core Concepts',
      duration: '2 Weeks',
      topics: [
        'Object-Oriented Programming (OOP)',
        'Advanced Array Manipulations',
        'Pointers & Memory Management',
        'Recursion Techniques',
        'Exception Handling',
        'File I/O Basics',
      ],
    },
    {
      phase: 'Phase 3: Data Structures & Algorithms',
      duration: '7 Weeks',
      topics: [
        'Advanced Arrays & Strings',
        'Linked Lists (Singly, Doubly, Circular)',
        'Stacks & Queues',
        'Recursion & Backtracking Strategies',
        'Binary Trees & Search Trees',
        'Heaps & Priority Queues',
        'Hashing and Hash Tables',
        'Greedy Algorithms',
        'Divide and Conquer',
        'Dynamic Programming',
        'Graph Theory and Algorithms',
        'Tries & Advanced Data Structures',
      ],
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Course Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Course Hero */}
        <View style={styles.hero}>
          <Badge style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE + RECORDINGS</Text>
          </Badge>
          <Text style={[styles.courseTitle, { color: theme.text }]}>{courseDetails.title}</Text>
          <Text style={[styles.courseDescription, { color: theme.textSecondary }]}>
            Start your coding journey from the ground up with our live class for college students. We begin with programming basics to build a strong foundation, then move on to mastering Data Structures & Algorithms. This step-by-step approach is designed to get you job-ready and confident for technical interviews.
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
            source={require('../assets/images/dsa.png')}
            style={styles.courseImage}
            resizeMode="contain"
            onError={(e) => console.log('Image load error:', e.nativeEvent.error)}
          />
        </View>

        {/* Pricing Card */}
        <View style={[styles.pricingCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
          <View style={styles.priceRow}>
            <View>
              <Text style={[styles.label, { color: theme.textSecondary }]}>DSA Live Class</Text>
              <View style={styles.priceContainer}>
                <Text style={[styles.salePrice, { color: theme.text }]}>{courseDetails.salePrice}</Text>
                <Text style={[styles.originalPrice, { color: theme.textSecondary }]}>{courseDetails.originalPrice}</Text>
              </View>
            </View>
            <Badge style={styles.discountBadge}>
              <Text style={styles.discountText}>{courseDetails.discount}</Text>
            </Badge>
          </View>
          <TouchableOpacity style={styles.enrollButton}>
            <Text style={styles.enrollButtonText}>Enroll Now</Text>
          </TouchableOpacity>
          <Text style={styles.emiText}>EMI also available</Text>
        </View>

        {/* Course Details */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Full Details ({courseDetails.batch})</Text>
          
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
              <Text style={[styles.detailLabel, { color: theme.textSecondary }]}>DSA Problems Covered</Text>
              <Text style={[styles.detailValue, { color: theme.text }]}>{courseDetails.problems}</Text>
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
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Icon name="check-circle" size={20} color={colors.yellow[400]} />
              <Text style={[styles.featureText, { color: theme.textSecondary }]}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Syllabus */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Syllabus</Text>
          
          {syllabus.map((phase, index) => (
            <View key={index} style={[styles.phaseCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={styles.phaseHeader}>
                <View style={styles.phaseNumber}>
                  <Text style={styles.phaseNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.phaseInfo}>
                  <Text style={[styles.phaseTitle, { color: theme.text }]}>{phase.phase}</Text>
                  <Text style={styles.phaseDuration}>{phase.duration}</Text>
                </View>
              </View>
              
              <View style={styles.topicsList}>
                {phase.topics.map((topic, topicIndex) => (
                  <View key={topicIndex} style={styles.topicItem}>
                    <View style={styles.topicDot} />
                    <Text style={[styles.topicText, { color: theme.textSecondary }]}>{topic}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  hero: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: colors.yellow[400],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginBottom: spacing.md,
  },
  liveBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.black,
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
  courseImage: {
    width: '100%',
    height: 200,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.xl,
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
  },
  label: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    marginBottom: spacing.xs,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  salePrice: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
  },
  originalPrice: {
    fontSize: fontSize.lg,
    color: colors.gray[500],
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: colors.yellow[400],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
  },
  discountText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.black,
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
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  featureText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.gray[300],
    lineHeight: fontSize.base * 1.5,
  },
  phaseCard: {
    backgroundColor: colors.gray[900],
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.gray[800],
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  phaseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  phaseNumber: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseNumberText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.black,
    color: colors.black,
  },
  phaseInfo: {
    flex: 1,
  },
  phaseTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  phaseDuration: {
    fontSize: fontSize.sm,
    color: colors.yellow[400],
    fontWeight: fontWeight.semibold,
  },
  topicsList: {
    gap: spacing.sm,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  topicDot: {
    width: 6,
    height: 6,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
    marginTop: 6,
  },
  topicText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.gray[300],
  },
  enrollButton: {
    backgroundColor: colors.yellow[400],
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  enrollButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.black,
  },
  emiText: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});
