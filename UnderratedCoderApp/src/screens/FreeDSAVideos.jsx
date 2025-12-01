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
import { dsaVideos } from '../data/freeCoursesData';

const FreeDSAVideos = ({ navigation }) => {
  const { theme } = useTheme();

  const videoSections = dsaVideos;

  const openYouTube = (url) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Java + DSA Course</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={[styles.introTitle, { color: theme.text }]}>
            Free Java + Data Structures & Algorithms Course
          </Text>
          <Text style={[styles.introText, { color: theme.textSecondary }]}>
            Master programming fundamentals and crack technical interviews at top companies. All videos are taught in Hindi.
          </Text>
        </View>

        {videoSections.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="video" size={64} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Course videos coming soon!
            </Text>
          </View>
        ) : (
          videoSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionHeaderLine, { backgroundColor: colors.yellow[400] }]} />
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  {section.topic}
                </Text>
              </View>
              
              <View style={styles.videosContainer}>
                {section.videos.map((video) => (
                  <TouchableOpacity
                    key={video.id}
                    style={[styles.videoCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
                    onPress={() => openYouTube(video.youtubeUrl)}
                  >
                    <View style={styles.thumbnailContainer}>
                      <Image
                        source={{ uri: video.thumbnail }}
                        style={styles.thumbnail}
                        resizeMode="cover"
                      />
                      <View style={styles.playIconOverlay}>
                        <Icon name="play-circle" size={48} color={colors.yellow[400]} />
                      </View>
                    </View>
                    <View style={styles.videoInfo}>
                      <Text style={[styles.videoTitle, { color: theme.text }]} numberOfLines={2}>
                        {video.title}
                      </Text>
                      <View style={styles.watchButton}>
                        <Icon name="youtube" size={16} color="#FF0000" />
                        <Text style={[styles.watchButtonText, { color: theme.textSecondary }]}>
                          Watch on YouTube
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))
        )}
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
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  sectionHeaderLine: {
    width: 4,
    height: 24,
    borderRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  videosContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  videoCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  thumbnailContainer: {
    width: '100%',
    height: 200,
    position: 'relative',
    backgroundColor: '#000',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playIconOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    lineHeight: 22,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  watchButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 16,
  },
});

export default FreeDSAVideos;
