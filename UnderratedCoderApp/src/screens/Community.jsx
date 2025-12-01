import React, { useState } from 'react';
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

const Community = ({ navigation }) => {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'College', 'DSA', 'DEV', 'AI ML', 'JOB', 'Career Guidance'];

  const blogPosts = [
    {
      id: 1,
      title: 'B.Tech Vs BCA: Which Course is Better for a Successful Career in Technology?',
      description: 'Confused between B.Tech and BCA? This guide breaks down the key differences in curriculum, career scope, and future prospects to help you make the best choice for your tech career.',
      image: 'https://www.underratedcoder.com/blog/blog4.webp',
      category: 'Career Guidance',
      date: '2nd October 2025',
      readTime: '4 min read',
      url: 'https://www.underratedcoder.com/blog/btech-vs-bca',
    },
    {
      id: 2,
      title: 'Hackathon Success Roadmap: From Tier 3 College to Winning Team - Complete Guide',
      description: 'Step-by-step guide to hackathon success for B.Tech students. Learn team formation, technical preparation, project execution strategies, and winning presentation techniques to balance academics and coding.',
      image: 'https://www.underratedcoder.com/blog/blog3.webp',
      category: 'Hackathon',
      date: '7th September 2025',
      readTime: '4 min read',
      url: 'https://www.underratedcoder.com/blog/hackathon-roadmap',
    },
    {
      id: 3,
      title: 'Timetable for B.Tech Students to manage Theoretical and Coding at the same time',
      description: 'Comprehensive weekly timetable for B.Tech CSE students. Hostel routine with balanced schedule for college classes, coding practice, DSA, development projects, and healthy sleep.',
      image: 'https://www.underratedcoder.com/blog/blog2.webp',
      category: 'Career Guidance',
      date: '2nd September 2025',
      readTime: '3 min read',
      url: 'https://www.underratedcoder.com/blog/timetable-btech',
    },
    {
      id: 4,
      title: 'DSA vs Development: Which Path Should College Students Choose?',
      description: 'Struggling to choose between DSA and development? This honest guide helps college students navigate this crucial decision with real-world insights.',
      image: 'https://www.underratedcoder.com/blog/blog1.webp',
      category: 'Career Guidance',
      date: '28th August 2025',
      readTime: '12 min read',
      url: 'https://www.underratedcoder.com/blog/dsa-vs-development',
    },
  ];

  const filteredBlogs = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const openBlog = (url) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Community Blogs</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro Section */}
        <View style={styles.intro}>
          <Text style={[styles.introTitle, { color: theme.text }]}>
            Coding Blogs & Guidance for Students
          </Text>
          <Text style={[styles.introText, { color: theme.textSecondary }]}>
            Stay updated with the latest articles, career guidance, and coding tips to help you succeed in your tech journey.
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: selectedCategory === category 
                    ? colors.yellow[400] 
                    : theme.cardBg,
                  borderColor: selectedCategory === category 
                    ? colors.yellow[400] 
                    : theme.border,
                },
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  {
                    color: selectedCategory === category 
                      ? colors.black 
                      : theme.text,
                  },
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Blog Posts */}
        <View style={styles.blogsContainer}>
          {filteredBlogs.map((post) => (
            <TouchableOpacity
              key={post.id}
              style={[styles.blogCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => openBlog(post.url)}
            >
              <Image
                source={{ uri: post.image }}
                style={styles.blogImage}
                resizeMode="cover"
              />
              <View style={styles.blogContent}>
                <View style={styles.blogMeta}>
                  <View style={[styles.categoryBadge, { backgroundColor: colors.yellow[400] + '20' }]}>
                    <Text style={[styles.categoryBadgeText, { color: colors.yellow[400] }]}>
                      {post.category}
                    </Text>
                  </View>
                  <Text style={[styles.blogDate, { color: theme.textSecondary }]}>
                    {post.date}
                  </Text>
                </View>

                <Text style={[styles.blogTitle, { color: theme.text }]} numberOfLines={2}>
                  {post.title}
                </Text>

                <Text style={[styles.blogDescription, { color: theme.textSecondary }]} numberOfLines={3}>
                  {post.description}
                </Text>

                <View style={styles.blogFooter}>
                  <View style={styles.readTimeContainer}>
                    <Icon name="clock" size={14} color={theme.textSecondary} />
                    <Text style={[styles.readTime, { color: theme.textSecondary }]}>
                      {post.readTime}
                    </Text>
                  </View>
                  <View style={styles.readMoreContainer}>
                    <Text style={[styles.readMore, { color: colors.yellow[400] }]}>
                      Read more
                    </Text>
                    <Icon name="arrow-right" size={16} color={colors.yellow[400]} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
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
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  blogsContainer: {
    paddingHorizontal: 20,
    gap: 20,
  },
  blogCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  blogImage: {
    width: '100%',
    height: 200,
  },
  blogContent: {
    padding: 16,
  },
  blogMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  blogDate: {
    fontSize: 12,
  },
  blogTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 24,
  },
  blogDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  blogFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readTime: {
    fontSize: 12,
  },
  readMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readMore: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Community;
