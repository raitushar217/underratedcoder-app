import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { colors } from '../styles/colors';

const ContactUs = ({ navigation }) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const socialLinks = [
    {
      id: 1,
      name: 'Instagram',
      followers: '200K+',
      icon: 'instagram',
      url: 'https://www.instagram.com/underratedcoder/',
    },
    {
      id: 2,
      name: 'WhatsApp',
      followers: 'Community',
      icon: 'message-circle',
      url: 'https://chat.whatsapp.com/GkgPn07Yzfx0TjNeTMlrYr',
    },
    {
      id: 3,
      name: 'YouTube',
      followers: '5M+ Views',
      icon: 'youtube',
      url: 'https://www.youtube.com/@coderunderrated?sub_confirmation=1',
    },
    {
      id: 4,
      name: 'LinkedIn',
      followers: 'Connect',
      icon: 'linkedin',
      url: 'https://www.linkedin.com/company/underratedcoder',
    },
  ];

  const openLink = (url) => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  const openEmail = () => {
    Linking.openURL('mailto:support@underratedcoder.com').catch(err => console.error('Failed to open email:', err));
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hello, I just visited the Website of Underrated Coder. I would like to know more about their services.');
    Linking.openURL(`https://api.whatsapp.com/send?phone=919310350273&text=${message}`).catch(err => console.error('Failed to open WhatsApp:', err));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Contact Us</Text>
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
            Got Questions? We're Here to Help!
          </Text>
          <Text style={[styles.introText, { color: theme.textSecondary }]}>
            Contact Underrated Coder today for quick answers and support.
          </Text>
        </View>

        {/* Contact Form */}
        <View style={styles.formContainer}>
          <Text style={[styles.formTitle, { color: theme.text }]}>Send us a message</Text>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.text }]}>Name *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.text }]}
              placeholder="Enter your name"
              placeholderTextColor={theme.textSecondary}
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.text }]}>Email Address *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.text }]}
              placeholder="Enter your email"
              placeholderTextColor={theme.textSecondary}
              keyboardType="email-address"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.text }]}>Contact Number *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.text }]}
              placeholder="Enter your phone number"
              placeholderTextColor={theme.textSecondary}
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(text) => setFormData({ ...formData, phone: text })}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.text }]}>Ask a Question/Share Feedback *</Text>
            <TextInput
              style={[styles.textArea, { backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.text }]}
              placeholder="Type your message here..."
              placeholderTextColor={theme.textSecondary}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              value={formData.message}
              onChangeText={(text) => setFormData({ ...formData, message: text })}
            />
          </View>

          <TouchableOpacity style={styles.submitButton}>
            <LinearGradient
              colors={[colors.yellow[400], colors.yellow[500]]}
              style={styles.submitGradient}
            >
              <Text style={styles.submitText}>Submit</Text>
              <Icon name="send" size={18} color={colors.black} />
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.alternativeContact}>
            <Text style={[styles.alternativeText, { color: theme.textSecondary }]}>
              Alternatively, you can email us at
            </Text>
            <TouchableOpacity onPress={openEmail}>
              <Text style={[styles.emailLink, { color: colors.yellow[400] }]}>
                support@underratedcoder.com
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Social Links */}
        <View style={styles.socialSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Join our Coder Community!
          </Text>

          <View style={styles.socialGrid}>
            {socialLinks.map((social) => (
              <TouchableOpacity
                key={social.id}
                style={[styles.socialCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
                onPress={() => openLink(social.url)}
              >
                <Icon name={social.icon} size={32} color={colors.yellow[400]} />
                <Text style={[styles.socialName, { color: theme.text }]}>
                  {social.name}
                </Text>
                <Text style={[styles.socialFollowers, { color: theme.textSecondary }]}>
                  {social.followers}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Contact */}
        <TouchableOpacity
          style={[styles.whatsappButton, { backgroundColor: '#25D366' }]}
          onPress={openWhatsApp}
        >
          <Icon name="message-circle" size={24} color="#fff" />
          <Text style={styles.whatsappText}>Chat on WhatsApp</Text>
        </TouchableOpacity>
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
  formContainer: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    minHeight: 120,
  },
  submitButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 10,
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  submitText: {
    color: colors.black,
    fontSize: 16,
    fontWeight: '600',
  },
  alternativeContact: {
    alignItems: 'center',
    marginTop: 20,
  },
  alternativeText: {
    fontSize: 14,
    marginBottom: 4,
  },
  emailLink: {
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  socialSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  socialCard: {
    width: '47%',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  socialName: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  socialFollowers: {
    fontSize: 13,
  },
  whatsappButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 10,
  },
  whatsappText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ContactUs;
