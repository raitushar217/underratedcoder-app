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
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { colors } from '../styles/colors';

const FreeCourses = ({ navigation }) => {
  const { theme } = useTheme();

  const handleJavaDSA = () => {
    navigation.navigate('FreeDSAVideos');
  };

  const handleMERN = () => {
    navigation.navigate('FreeFullstackVideos');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Free Courses</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={[styles.title, { color: theme.text }]}>
            Free Coding Course
          </Text>
          
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            We believe quality education should be accessible to everyone. Choose a path below to master in-demand skills with our expert-led video courses, taught in Hindi.
          </Text>

          {/* Course Buttons */}
          <View style={styles.courseButtonsContainer}>
            <TouchableOpacity
              style={styles.courseButtonWrapper}
              onPress={handleJavaDSA}
            >
              <LinearGradient
                colors={[colors.yellow[400], colors.yellow[500]]}
                style={styles.courseButtonGradient}
              >
                <Text style={styles.courseButtonText}>Java + Data Structures & Algorithms</Text>
                <Icon name="arrow-right" size={20} color={colors.black} />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.courseButtonWrapper}
              onPress={handleMERN}
            >
              <LinearGradient
                colors={[colors.yellow[400], colors.yellow[500]]}
                style={styles.courseButtonGradient}
              >
                <Text style={styles.courseButtonText}>Fullstack Web Development (MERN)</Text>
                <Icon name="arrow-right" size={20} color={colors.black} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Difference Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            The Underrated Coder Difference: More Than Just Video Lectures
          </Text>
          <Text style={[styles.sectionText, { color: theme.textSecondary }]}>
            You've probably seen hundreds of online courses. Many are too fast, too slow, or taught in a way that doesn't connect. We do things differently. Our entire philosophy is built around one simple idea: teaching you the skills you actually need to get a job, in a way that you'll actually understand.
          </Text>
          <Text style={[styles.sectionText, { color: theme.textSecondary }]}>
            That's why our courses are taught primarily in <Text style={{ fontWeight: '600', color: theme.text }}>Hindi</Text>. We believe that when you're learning complex topics like programming, you shouldn't have to translate in your head. Learning in your native language allows you to grasp difficult concepts faster and more deeply. We focus on a practical, hands-on approach. You won't just watch us code; you'll build alongside us, making the same mistakes and learning how to fix them—just like a real developer does.
          </Text>
        </View>

        {/* Which Path Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Which Path is Right for You? MERN Stack vs. Java + DSA
          </Text>
          <Text style={[styles.sectionText, { color: theme.textSecondary }]}>
            This is a big question for many students. Both paths lead to fantastic careers, but they cater to different interests and job interview styles. Let's break it down.
          </Text>

          {/* Choice Cards */}
          <View style={styles.choiceContainer}>
          {/* Java + DSA Choice */}
          <View style={[styles.choiceCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={[styles.choiceTitle, { color: theme.text }]}>
              Choose Java + DSA If...
            </Text>
            
            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You want to crack interviews at top product companies.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  Companies like Amazon, Google, Microsoft, and Adobe test Data Structures and Algorithms rigorously. A strong DSA foundation is non-negotiable for getting into these top-tier SDE roles.
                </Text>
              </View>
            </View>

            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You enjoy logic and problem-solving.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  DSA is like a mental gym. It trains your brain to think algorithmically and break down complex problems into manageable steps—a skill that is essential for any serious software engineer.
                </Text>
              </View>
            </View>

            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You want a rock-solid programming foundation.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  Java is a robust, powerful language used to build large-scale systems. Mastering Java and DSA gives you a deep understanding of programming that you can apply to any other language you learn in the future.
                </Text>
              </View>
            </View>

          </View>

          {/* MERN Choice */}
          <View style={[styles.choiceCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <Text style={[styles.choiceTitle, { color: theme.text }]}>
              Choose Fullstack (MERN) If...
            </Text>
            
            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You love to build and see results instantly.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  Web development is incredibly rewarding. You write some code, refresh your browser, and boom—your creation is right there. If you're a visual learner who enjoys building tangible products, MERN is for you.
                </Text>
              </View>
            </View>

            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You want to work in startups.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  Startups in hubs like Bangalore and Gurgaon love the MERN stack because it allows them to build and scale web applications quickly.
                </Text>
              </View>
            </View>

            <View style={styles.bulletPoint}>
              <Text style={[styles.bullet, { color: theme.text }]}>•</Text>
              <View style={styles.bulletContent}>
                <Text style={[styles.bulletTitle, { color: theme.text }]}>
                  You want a versatile skillset.
                </Text>
                <Text style={[styles.bulletDescription, { color: theme.textSecondary }]}>
                  As a full-stack developer, you are the complete package. You can build the user-facing website (frontend) and the server that powers it (backend), making you an incredibly valuable asset to any team.
                </Text>
              </View>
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
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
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
  hero: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
  },
  courseButtonsContainer: {
    gap: 12,
    marginTop: 8,
  },
  courseButtonWrapper: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  courseButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  courseButtonText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
    flex: 1,
  },
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 32,
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },
  choiceContainer: {
    gap: 16,
    marginTop: 20,
  },
  choiceCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  choiceTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  bullet: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
    fontWeight: 'bold',
  },
  bulletContent: {
    flex: 1,
  },
  bulletTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 22,
  },
  bulletDescription: {
    fontSize: 14,
    lineHeight: 21,
  },

});

export default FreeCourses;
