import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useTheme } from '../context/ThemeContext';
import { colors } from '../styles/colors';

const AboutUs = ({ navigation }) => {
  const { theme } = useTheme();

  const stats = [
    { number: '200K+', label: 'Total Audience' },
    { number: '5M+', label: 'Monthly Views' },
    { number: '20K+', label: 'Registered Users' },
    { number: '5K+', label: 'Students Placed' },
  ];

  const freeResources = [
    'Roadmap',
    'Quiz',
    'Coding Notes',
    'Free Course',
    'College Admissions',
    'Community Support',
  ];

  const premiumExperience = [
    'Live Class',
    '1:1 Mentorship',
  ];

  const team = [
    {
      id: 1,
      name: 'Kartik Rai',
      role: 'Founder & Lead Instructor',
      description: 'Fullstack developer with 3+ years experience mentoring thousands of students',
      image: 'https://www.underratedcoder.com/team/kartik.webp',
    },
    {
      id: 2,
      name: 'Mayank Kathuria',
      role: 'Co-Founder',
      description: 'Leads business strategy, decision-making, and growth initiatives at Underrated Coder.',
      image: 'https://www.underratedcoder.com/team/mayank.webp',
    },
    {
      id: 3,
      name: 'Aman Pushpakar',
      role: 'CEO & Manager',
      description: 'Leading Innovation, Growth, and skill-focused learning in the EdTech space.',
      image: 'https://www.underratedcoder.com/team/aman.webp',
    },
    {
      id: 4,
      name: 'Diyansh Dixit',
      role: 'Campus Ambassador Head',
      description: 'Manages all Campus Ambassadors of Underrated Coder.',
      image: 'https://www.underratedcoder.com/team/divyansh.webp',
    },
    {
      id: 5,
      name: 'Twinkle Jaiswal',
      role: 'Software Developer',
      description: 'Builds and maintains the Underrated Coder website, managing all freelance Team.',
      image: 'https://www.underratedcoder.com/team/twinkle.webp',
    },
    {
      id: 6,
      name: 'Navneet Mishra',
      role: 'SEO Expert',
      description: 'Optimizes Underrated Coder\'s content and strategy to rank higher on search engines.',
      image: 'https://www.underratedcoder.com/team/navneet.webp',
    },
    {
      id: 7,
      name: 'Shubham Jha',
      role: 'Graphic Designer',
      description: 'Creates all thumbnails, templates, and graphics for Underrated Coder.',
      image: 'https://www.underratedcoder.com/team/shubham.webp',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>About Us</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.section}>
          <Text style={[styles.mainTitle, { color: theme.text }]}>
            Welcome to Underrated Coder
          </Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            At Underrated Coder, we believe anyone can learn to code — all it takes is the right guidance and a supportive community. We teach live, interactive coding classes starting from the absolute basics and moving step-by-step to advanced concepts like Data Structures, Algorithms, and Full Stack Development.
          </Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            Our approach is practical and hands-on. You won't just watch videos — you'll code along with us, work on real projects, and understand how programming works in the real world.
          </Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Our Impact in Numbers
          </Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View
                key={index}
                style={[styles.statCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              >
                <Text style={[styles.statNumber, { color: colors.yellow[400] }]}>
                  {stat.number}
                </Text>
                <Text style={[styles.statLabel, { color: theme.text }]}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* What We Offer Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            What We Offer
          </Text>

          <View style={[styles.offerCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={[styles.offerTitle, { color: theme.text }]}>Free Resources</Text>
            {freeResources.map((resource, index) => (
              <View key={index} style={styles.offerItem}>
                <Icon name="check-circle" size={18} color={colors.yellow[400]} />
                <Text style={[styles.offerText, { color: theme.textSecondary }]}>
                  {resource}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.offerCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={[styles.offerTitle, { color: theme.text }]}>Premium Experience</Text>
            {premiumExperience.map((item, index) => (
              <View key={index} style={styles.offerItem}>
                <Icon name="star" size={18} color={colors.yellow[400]} />
                <Text style={[styles.offerText, { color: theme.textSecondary }]}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Team Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Our Amazing Team
          </Text>
          {team.map((member) => (
            <View
              key={member.id}
              style={[styles.teamCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
            >
              <Image
                source={{ uri: member.image }}
                style={styles.teamImage}
                resizeMode="cover"
              />
              <View style={styles.teamInfo}>
                <Text style={[styles.teamName, { color: theme.text }]}>
                  {member.name}
                </Text>
                <Text style={[styles.teamRole, { color: colors.yellow[400] }]}>
                  {member.role}
                </Text>
                <Text style={[styles.teamDescription, { color: theme.textSecondary }]}>
                  {member.description}
                </Text>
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
    padding: 20,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  section: {
    padding: 20,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 36,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 16,
  },
  statsSection: {
    padding: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statCard: {
    width: '47%',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    textAlign: 'center',
  },
  offerCard: {
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  offerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  offerText: {
    fontSize: 15,
  },
  teamCard: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 16,
  },
  teamImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  teamRole: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  teamDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default AboutUs;
