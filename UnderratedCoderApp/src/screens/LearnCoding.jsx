import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { useTheme } from '../context/ThemeContext';
import { colors } from '../styles/colors';

const LearnCoding = ({ navigation }) => {
  const { theme } = useTheme();

  const liveClasses = [
    {
      id: 1,
      title: 'DSA Live Class',
      description: 'Data Structures & Algorithms',
      image: 'https://www.underratedcoder.com/dsa.webp',
      price: '₹2,999',
      originalPrice: '₹9,999',
      discount: '70% OFF',
      features: [
        'Programming from Basics',
        '200+ DSA problems',
        'Interview-focused training',
        'Weekly mock interviews',
        'Java & C++ support',
        'Lifetime access to recordings',
      ],
      duration: '3 months',
      schedule: 'Saturday - Sunday',
      timing: '10pm - 12am',
      screen: 'DSACourse',
    },
    {
      id: 2,
      title: 'Fullstack MERN Live Class',
      description: 'Next.js + MERN Stack',
      image: 'https://www.underratedcoder.com/full-stack.webp',
      price: '₹2,999',
      originalPrice: '₹9,999',
      discount: '70% OFF',
      features: [
        'Web Development from Basics',
        '3 months Daily Live Class',
        '2 Industry Level Projects',
        'Resume & Interview Preparation',
        'Dedicated Doubt Class',
        'Live Class Completion Certificate',
      ],
      duration: '3 months',
      schedule: 'Monday - Friday',
      timing: '10pm - 11pm',
      screen: 'FullStackCourse',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Learn Coding</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={[styles.introTitle, { color: theme.text }]}>
            Choose Your Live Class
          </Text>
          <Text style={[styles.introText, { color: theme.textSecondary }]}>
            Join our live evening classes with hands-on projects, mentorship, and interview-focused career support. Taught in Hindi.
          </Text>
        </View>

        {liveClasses.map((course) => (
          <View
            key={course.id}
            style={[styles.classCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
          >
            {/* Course Image */}
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: course.image }}
                style={styles.courseImage}
                resizeMode="cover"
              />
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{course.discount}</Text>
              </View>
            </View>

            {/* Course Content */}
            <View style={styles.courseContent}>
              <Text style={[styles.courseTitle, { color: theme.text }]}>
                {course.title}
              </Text>
              <Text style={[styles.courseDescription, { color: theme.textSecondary }]}>
                {course.description}
              </Text>

              {/* Price */}
              <View style={styles.priceContainer}>
                <Text style={[styles.price, { color: colors.yellow[400] }]}>
                  {course.price}
                </Text>
                <Text style={[styles.originalPrice, { color: theme.textSecondary }]}>
                  {course.originalPrice}
                </Text>
              </View>

              {/* Course Info */}
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}>
                  <Icon name="calendar" size={16} color={theme.textSecondary} />
                  <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                    {course.duration}
                  </Text>
                </View>
                <View style={styles.infoItem}>
                  <Icon name="clock" size={16} color={theme.textSecondary} />
                  <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                    {course.timing}
                  </Text>
                </View>
                <View style={styles.infoItem}>
                  <Icon name="repeat" size={16} color={theme.textSecondary} />
                  <Text style={[styles.infoText, { color: theme.textSecondary }]}>
                    {course.schedule}
                  </Text>
                </View>
              </View>

              {/* Features */}
              <View style={styles.featuresContainer}>
                {course.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Icon name="check-circle" size={16} color={colors.yellow[400]} />
                    <Text style={[styles.featureText, { color: theme.text }]}>
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Action Button */}
              <TouchableOpacity
                style={styles.detailsButton}
                onPress={() => navigation.navigate(course.screen)}
              >
                <LinearGradient
                  colors={[colors.yellow[400], colors.yellow[500]]}
                  style={styles.buttonGradient}
                >
                  <Text style={styles.buttonText}>View Details</Text>
                  <Icon name="arrow-right" size={18} color={colors.black} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  intro: {
    padding: 20,
  },
  introTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 32,
  },
  introText: {
    fontSize: 15,
    lineHeight: 22,
  },
  classCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
  },
  courseImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: colors.yellow[400],
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  discountText: {
    color: colors.black,
    fontSize: 14,
    fontWeight: 'bold',
  },
  courseContent: {
    padding: 20,
  },
  courseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  courseDescription: {
    fontSize: 14,
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  originalPrice: {
    fontSize: 18,
    textDecorationLine: 'line-through',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 13,
  },
  featuresContainer: {
    marginBottom: 20,
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    fontSize: 14,
    flex: 1,
  },
  detailsButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  buttonText: {
    color: colors.black,
    fontSize: 15,
    fontWeight: '600',
  },
});

export default LearnCoding;
