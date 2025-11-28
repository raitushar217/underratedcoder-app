import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const featuredCourses = [
    {
      id: 1,
      title: 'DSA LIVE CLASS',
      category: 'Data Structures',
      students: '2,500+',
      difficulty: 'Intermediate',
      rating: 4.9,
      originalPrice: '₹4,999',
      currentPrice: '₹2,999',
      discount: '40% OFF',
      features: ['Live Interactive Sessions', 'Doubt Resolution', 'Career Guidance'],
    },
    {
      id: 2,
      title: 'FULLSTACK WEB DEVELOPMENT',
      category: 'Web Development',
      students: '5,200+',
      difficulty: 'Beginner to Advanced',
      rating: 4.8,
      originalPrice: '₹4,999',
      currentPrice: '₹2,999',
      discount: '40% OFF',
      features: ['MERN Stack', 'Live Projects', 'Industry Mentorship'],
    },
  ];

  const stats = [
    { icon: 'users', number: '7,000+', label: 'Students Mentored' },
    { icon: 'award', number: '6+', label: 'Hackathon Wins' },
    { icon: 'check-circle', number: '100%', label: 'Verified Certificates' },
    { icon: 'code', number: '50+', label: 'Live Projects' },
  ];

  const quickActions = [
    { icon: 'code', label: 'Start Coding' },
    { icon: 'book-open', label: 'Free Courses' },
    { icon: 'users', label: 'Community' },
    { icon: 'award', label: 'Challenges' },
  ];

  const whyUnderratedCoder = [
    {
      icon: 'book-open',
      title: 'Structured Learning',
      description: 'Comprehensive curriculum designed for real-world skills',
    },
    {
      icon: 'code',
      title: 'Project-Based Approach',
      description: 'Learn by building actual projects with industry standards',
    },
    {
      icon: 'users',
      title: 'Career Support',
      description: 'Get placement assistance and interview preparation',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setIsMenuOpen(true)} style={styles.iconButton}>
            <Icon name="menu" size={28} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Home</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => setIsDarkMode(!isDarkMode)} style={styles.iconButton}>
              <Icon name={isDarkMode ? 'sun' : 'moon'} size={24} color={colors.yellow[400]} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="bell" size={24} color={colors.white} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Icon name="code" size={40} color={colors.yellow[400]} />
            </View>
            <View style={styles.statusDot} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>
              <Text style={styles.heroWord}>College</Text>
              <Text style={styles.heroArrow}> → </Text>
              <Text style={styles.heroWord}>Coding</Text>
              <Text style={styles.heroArrow}> → </Text>
              <Text style={styles.heroWord}>Career</Text>
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Start Your Journey</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickActionCard}>
                <LinearGradient
                  colors={[colors.yellow[400], colors.yellow[500]]}
                  style={styles.quickActionGradient}
                >
                  <Icon name={action.icon} size={20} color={colors.black} />
                  <Text style={styles.quickActionLabel}>{action.label}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Courses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Live Classes</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All →</Text>
            </TouchableOpacity>
          </View>
          
          {featuredCourses.map((course) => (
            <Card key={course.id} style={styles.courseCard}>
              <View style={styles.courseHeader}>
                <Badge style={styles.liveBadge}>
                  <Text style={styles.liveBadgeText}>🔴 LIVE</Text>
                </Badge>
                <Badge variant="success">
                  <Text>{course.discount}</Text>
                </Badge>
              </View>
              
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseCategory}>{course.category}</Text>
              
              <View style={styles.courseStats}>
                <View style={styles.courseStat}>
                  <Icon name="users" size={16} color={colors.gray[400]} />
                  <Text style={styles.courseStatText}>{course.students}</Text>
                </View>
                <View style={styles.courseStat}>
                  <Icon name="star" size={16} color={colors.yellow[400]} />
                  <Text style={styles.courseStatText}>{course.rating}</Text>
                </View>
                <Badge variant="outline" textStyle={styles.difficultyText}>
                  {course.difficulty}
                </Badge>
              </View>

              <View style={styles.featuresContainer}>
                {course.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <View style={styles.featureDot} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.priceContainer}>
                <Text style={styles.originalPrice}>{course.originalPrice}</Text>
                <Text style={styles.currentPrice}>{course.currentPrice}</Text>
              </View>

              <Button style={styles.enrollButton}>
                Enroll Now
              </Button>
            </Card>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.section}>
          <Text style={styles.statsDescription}>
            Transform your career with industry-relevant coding skills and expert mentorship
          </Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <Icon name={stat.icon} size={20} color={colors.yellow[400]} />
                </View>
                <Text style={styles.statNumber}>{stat.number}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Why UnderratedCoder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why UnderratedCoder?</Text>
          {whyUnderratedCoder.map((item, index) => (
            <View key={index} style={styles.whyCard}>
              <View style={styles.whyIconContainer}>
                <Icon name={item.icon} size={20} color={colors.yellow[400]} />
              </View>
              <View style={styles.whyContent}>
                <Text style={styles.whyTitle}>{item.title}</Text>
                <Text style={styles.whyDescription}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Expert Guidance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Expert Guidance</Text>
          <Card style={styles.expertCard}>
            <View style={styles.expertHeader}>
              <View style={styles.expertAvatarContainer}>
                <LinearGradient
                  colors={[colors.yellow[400], colors.yellow[500]]}
                  style={styles.expertAvatar}
                >
                  <Text style={styles.expertInitials}>KR</Text>
                </LinearGradient>
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedCheck}>✓</Text>
                </View>
              </View>
              <View style={styles.expertInfo}>
                <Text style={styles.expertName}>Kartik Rai</Text>
                <Text style={styles.expertTitle}>Software Engineer & Mentor</Text>
              </View>
            </View>
            <View style={styles.expertExperience}>
              {[
                'Real-world experience with Next.js, Angular, React, Node.js & more',
                'Successfully mentored over 7,000 students to success',
                'Winner of 6+ Hackathons',
              ].map((exp, index) => (
                <View key={index} style={styles.experienceItem}>
                  <View style={styles.experienceDot} />
                  <Text style={styles.experienceText}>{exp}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Certificate Section */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={styles.sectionTitle}>Receive a Signed Certificate</Text>
          <LinearGradient
            colors={[colors.yellow[400], colors.yellow[500], colors.yellow[600]]}
            style={styles.certificateCard}
          >
            <View style={styles.certificateHeader}>
              <View style={styles.certificateIconContainer}>
                <Icon name="award" size={28} color={colors.yellow[400]} />
              </View>
              <View>
                <Text style={styles.certificateTitle}>Industry Recognized</Text>
                <Text style={styles.certificateSubtitle}>Professional Certificate</Text>
              </View>
            </View>
            
            <Text style={styles.certificateDescription}>
              Showcase your skills and stand out to recruiters with a verified certificate upon successful course completion.
            </Text>
            
            <View style={styles.certificateFeatures}>
              {[
                'Shareable on LinkedIn to boost your profile',
                'Contains a unique ID for employer verification',
                'Recognized credential for your hard work and skills',
              ].map((feature, index) => (
                <View key={index} style={styles.certificateFeature}>
                  <Icon name="check-circle" size={16} color={colors.black} />
                  <Text style={styles.certificateFeatureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>
      </ScrollView>

      {/* Bottom Navigation Buttons */}
      <View style={styles.bottomNav}>
        <Button
          style={styles.navButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Icon name="log-in" size={20} color={colors.black} />
          <Text style={styles.navButtonText}>Sign In</Text>
        </Button>
        <Button
          style={styles.navButton}
          onPress={() => navigation.navigate('Jobs')}
        >
          <Icon name="briefcase" size={20} color={colors.black} />
          <Text style={styles.navButtonText}>Jobs</Text>
        </Button>
      </View>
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
    padding: spacing['2xl'],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800] + '80',
    backgroundColor: colors.black + 'F2',
  },
  headerTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  headerRight: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  iconButton: {
    padding: spacing.md,
    borderRadius: borderRadius['2xl'],
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 8,
    height: 8,
    backgroundColor: colors.red[500],
    borderRadius: borderRadius.full,
  },
  hero: {
    padding: spacing['2xl'],
    alignItems: 'center',
  },
  logoContainer: {
    position: 'relative',
    marginBottom: spacing['3xl'],
  },
  logo: {
    width: 128,
    height: 128,
    borderRadius: borderRadius['2xl'],
    backgroundColor: colors.gray[900],
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusDot: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    backgroundColor: colors.green[500],
    borderRadius: borderRadius.full,
    borderWidth: 4,
    borderColor: colors.black,
  },
  heroText: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    textAlign: 'center',
  },
  heroWord: {
    color: colors.white,
  },
  heroArrow: {
    color: colors.yellow[400],
    fontSize: fontSize['3xl'],
  },
  section: {
    padding: spacing['2xl'],
  },
  lastSection: {
    paddingBottom: spacing['7xl'] + spacing['2xl'],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing['2xl'],
  },
  viewAll: {
    color: colors.yellow[400],
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  quickActionCard: {
    width: '47%',
  },
  quickActionGradient: {
    padding: spacing['2xl'],
    borderRadius: borderRadius['2xl'],
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 90,
    justifyContent: 'center',
  },
  quickActionLabel: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
  },
  courseCard: {
    marginBottom: spacing['2xl'],
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  liveBadge: {
    backgroundColor: colors.red[500],
  },
  liveBadgeText: {
    color: colors.white,
  },
  courseTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.md,
  },
  courseCategory: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.yellow[400],
    marginBottom: spacing.lg,
  },
  courseStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  courseStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  courseStatText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
  },
  difficultyText: {
    fontSize: fontSize.sm,
  },
  featuresContainer: {
    backgroundColor: colors.gray[900] + '80',
    padding: spacing.lg,
    borderRadius: borderRadius['2xl'],
    marginBottom: spacing['2xl'],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  featureDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
  },
  featureText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[300],
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  originalPrice: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    textDecorationLine: 'line-through',
  },
  currentPrice: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.yellow[400],
  },
  enrollButton: {
    width: '100%',
  },
  statsDescription: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.gray[300],
    textAlign: 'center',
    marginBottom: spacing['3xl'],
    lineHeight: fontSize.lg * 1.6,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.gray[900],
    padding: spacing['2xl'],
    borderRadius: borderRadius['2xl'],
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[700],
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400] + '1A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  statNumber: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
    textAlign: 'center',
  },
  whyCard: {
    flexDirection: 'row',
    backgroundColor: colors.gray[800],
    padding: spacing['2xl'],
    borderRadius: borderRadius['2xl'],
    borderLeftWidth: 4,
    borderLeftColor: colors.yellow[400],
    marginBottom: spacing.lg,
    gap: spacing.lg,
  },
  whyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.yellow[400] + '1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyContent: {
    flex: 1,
  },
  whyTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
    marginBottom: spacing.md,
  },
  whyDescription: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[300],
    lineHeight: fontSize.base * 1.6,
  },
  expertCard: {
    padding: spacing['3xl'],
  },
  expertHeader: {
    flexDirection: 'row',
    gap: spacing['2xl'],
    marginBottom: spacing['3xl'],
  },
  expertAvatarContainer: {
    position: 'relative',
  },
  expertAvatar: {
    width: 96,
    height: 96,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expertInitials: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.black,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    backgroundColor: colors.blue[600],
    borderRadius: borderRadius.full,
    borderWidth: 3,
    borderColor: colors.gray[800],
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedCheck: {
    color: colors.white,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  expertInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  expertName: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  expertTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.yellow[400],
  },
  expertExperience: {
    gap: spacing.lg,
  },
  experienceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  experienceDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
    marginTop: spacing.sm,
  },
  experienceText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[300],
    flex: 1,
    lineHeight: fontSize.base * 1.6,
  },
  certificateCard: {
    padding: spacing['3xl'],
    borderRadius: borderRadius['3xl'],
  },
  certificateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  certificateIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: colors.black,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  certificateTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.black,
    color: colors.black,
  },
  certificateSubtitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.black + 'B3',
  },
  certificateDescription: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.black,
    marginBottom: spacing['2xl'],
    lineHeight: fontSize.base * 1.6,
  },
  certificateFeatures: {
    gap: spacing.lg,
  },
  certificateFeature: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  certificateFeatureText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.black,
    flex: 1,
    lineHeight: fontSize.base * 1.6,
  },
  bottomNav: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: colors.gray[800],
  },
  navButton: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  navButtonText: {
    color: colors.black,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
  },
});
