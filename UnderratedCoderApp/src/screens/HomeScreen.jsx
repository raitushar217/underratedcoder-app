import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Modal,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { useTheme } from '../context/ThemeContext';

export const HomeScreen = ({ navigation }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, theme, toggleTheme } = useTheme();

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
    { icon: 'code', label: 'Learn Coding' },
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
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setIsMenuOpen(true)} style={styles.iconButton}>
            <Icon name="menu" size={28} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Home</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
              <Icon name={isDarkMode ? 'sun' : 'moon'} size={24} color={colors.yellow[400]} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Icon name="bell" size={24} color={theme.text} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Image 
                source={require('../assets/images/logo.png')} 
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.statusDot} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>
              <Text style={[styles.heroWord, { color: theme.text }]}>College</Text>
              <Text style={[styles.heroArrow, { color: colors.yellow[400] }]}> → </Text>
              <Text style={[styles.heroWord, { color: theme.text }]}>Coding</Text>
              <Text style={[styles.heroArrow, { color: colors.yellow[400] }]}> → </Text>
              <Text style={[styles.heroWord, { color: theme.text }]}>Career</Text>
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Start Your Journey</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.quickActionCard}
                onPress={() => {
                  if (action.label === 'Free Courses') {
                    navigation.navigate('FreeCourses');
                  } else if (action.label === 'Learn Coding') {
                    navigation.navigate('LearnCoding');
                  } else if (action.label === 'Community') {
                    navigation.navigate('Community');
                  }
                }}
              >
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
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Live Classes</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All →</Text>
            </TouchableOpacity>
          </View>
          
          {featuredCourses.map((course) => (
            <Card key={course.id} style={[styles.courseCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={styles.courseHeader}>
                <Badge style={styles.liveBadge}>
                  <Text style={styles.liveBadgeText}>🔴 LIVE</Text>
                </Badge>
                <Badge variant="success">
                  <Text>{course.discount}</Text>
                </Badge>
              </View>
              
              <Text style={[styles.courseTitle, { color: theme.text }]}>{course.title}</Text>
              <Text style={[styles.courseCategory, { color: theme.textSecondary }]}>{course.category}</Text>
              
              <View style={styles.courseStats}>
                <View style={styles.courseStat}>
                  <Icon name="users" size={16} color={colors.gray[400]} />
                  <Text style={[styles.courseStatText, { color: theme.textSecondary }]}>{course.students}</Text>
                </View>
                <View style={styles.courseStat}>
                  <Icon name="star" size={16} color={colors.yellow[400]} />
                  <Text style={[styles.courseStatText, { color: theme.textSecondary }]}>{course.rating}</Text>
                </View>
                <View style={styles.difficultyBadge}>
                  <Text style={styles.difficultyText}>{course.difficulty}</Text>
                </View>
              </View>

              <View style={styles.featuresContainer}>
                {course.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <View style={styles.featureDot} />
                    <Text style={[styles.featureText, { color: theme.textSecondary }]}>{feature}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.priceContainer}>
                <Text style={styles.originalPrice}>{course.originalPrice}</Text>
                <Text style={styles.currentPrice}>{course.currentPrice}</Text>
              </View>

              <Button 
                style={styles.enrollButton}
                onPress={() => {
                  if (course.title === 'FULLSTACK WEB DEVELOPMENT') {
                    navigation.navigate('FullStackCourse');
                  } else if (course.title === 'DSA LIVE CLASS') {
                    navigation.navigate('DSACourse');
                  }
                }}
              >
                Enroll Now
              </Button>
            </Card>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.section}>
          <Text style={[styles.statsDescription, { color: theme.textSecondary }]}>
            Transform your career with industry-relevant coding skills and expert mentorship
          </Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={[styles.statCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
                <View style={styles.statIconContainer}>
                  <Icon name={stat.icon} size={20} color={colors.yellow[400]} />
                </View>
                <Text style={[styles.statNumber, { color: theme.text }]}>{stat.number}</Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Why UnderratedCoder */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Why UnderratedCoder?</Text>
          {whyUnderratedCoder.map((item, index) => (
            <View key={index} style={[styles.whyCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <View style={styles.whyIconContainer}>
                <Icon name={item.icon} size={20} color={colors.yellow[400]} />
              </View>
              <View style={styles.whyContent}>
                <Text style={[styles.whyTitle, { color: theme.text }]}>{item.title}</Text>
                <Text style={[styles.whyDescription, { color: theme.textSecondary }]}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Expert Guidance */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Expert Guidance</Text>
          <Card style={[styles.expertCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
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
                <Text style={[styles.expertName, { color: theme.text }]}>Kartik Rai</Text>
                <Text style={[styles.expertTitle, { color: colors.yellow[400] }]}>Software Engineer & Mentor</Text>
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
                  <Text style={[styles.experienceText, { color: theme.textSecondary }]}>{exp}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Certificate Section */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Receive a Signed Certificate</Text>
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

      {/* Side Menu Modal */}
      <Modal
        visible={isMenuOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsMenuOpen(false)}
        >
          <View style={[styles.sideMenu, { backgroundColor: theme.bg }]}>
            <TouchableOpacity
              style={styles.closeMenuButton}
              onPress={() => setIsMenuOpen(false)}
            >
              <Icon name="x" size={28} color={theme.text} />
            </TouchableOpacity>

            <View style={styles.menuHeader}>
              <View style={styles.menuLogo}>
                <Image 
                  source={require('../assets/images/logo.png')} 
                  style={styles.menuLogoImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={[styles.menuTitle, { color: theme.text }]}>UnderratedCoder</Text>
            </View>

            <View style={styles.menuItems}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsMenuOpen(false);
                  navigation.navigate('Home');
                }}
              >
                <Icon name="home" size={24} color={colors.yellow[400]} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>Home</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsMenuOpen(false);
                  navigation.navigate('Login');
                }}
              >
                <Icon name="user" size={24} color={colors.yellow[400]} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsMenuOpen(false);
                  navigation.navigate('Admissions');
                }}
              >
                <Icon name="book" size={24} color={colors.yellow[400]} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>College Admissions</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsMenuOpen(false);
                  navigation.navigate('ContactUs');
                }}
              >
                <Icon name="mail" size={24} color={colors.yellow[400]} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>Contact Us</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => {
                  setIsMenuOpen(false);
                  navigation.navigate('AboutUs');
                }}
              >
                <Icon name="info" size={24} color={colors.yellow[400]} />
                <Text style={[styles.menuItemText, { color: theme.text }]}>About Us</Text>
              </TouchableOpacity>

              <View style={[styles.menuDivider, { backgroundColor: theme.border }]} />

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => setIsMenuOpen(false)}
              >
                <Icon name="book-open" size={24} color={colors.gray[400]} />
                <Text style={[styles.menuItemText, { color: theme.textSecondary }]}>Free Courses</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => setIsMenuOpen(false)}
              >
                <Icon name="users" size={24} color={colors.gray[400]} />
                <Text style={[styles.menuItemText, { color: theme.textSecondary }]}>Community</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.menuItem}
                onPress={() => setIsMenuOpen(false)}
              >
                <Icon name="settings" size={24} color={colors.gray[400]} />
                <Text style={[styles.menuItemText, { color: theme.textSecondary }]}>Settings</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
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
    width: 150,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 150,
    height: 150,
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
    width: '100%',
    paddingHorizontal: spacing.md,
  },
  heroTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    textAlign: 'center',
    flexWrap: 'wrap',
    flexDirection: 'row',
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
  difficultyBadge: {
    backgroundColor: colors.yellow[400],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
    flex: 1,
    maxWidth: 150,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    color: colors.black,
    flexWrap: 'wrap',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  sideMenu: {
    width: 280,
    height: '100%',
    paddingTop: spacing['4xl'],
    paddingHorizontal: spacing.lg,
    borderTopRightRadius: borderRadius['3xl'],
    borderBottomRightRadius: borderRadius['3xl'],
    shadowColor: colors.black,
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  closeMenuButton: {
    position: 'absolute',
    top: spacing['2xl'],
    right: spacing['2xl'],
    padding: spacing.md,
    zIndex: 10,
  },
  menuHeader: {
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[700],
    marginBottom: spacing['2xl'],
  },
  menuLogo: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  menuLogoImage: {
    width: 80,
    height: 80,
  },
  menuTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
  },
  menuItems: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.sm,
  },
  menuItemText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  menuDivider: {
    height: 1,
    marginVertical: spacing.lg,
  },
});
