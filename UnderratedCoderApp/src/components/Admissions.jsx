import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Button } from './ui/Button';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { useTheme } from '../context/ThemeContext';

export const Admissions = ({ navigation }) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    location: '',
    fullName: '',
    whatsappNumber: '',
    city: '',
    tenthPercentage: '',
    twelfthPercentage: '',
    entrancePercentile: '',
    course: '',
    budget: '',
    paymentMode: '',
    timeline: '',
    parentsTalked: '',
  });

  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showCoursePicker, setShowCoursePicker] = useState(false);
  const [showBudgetPicker, setShowBudgetPicker] = useState(false);
  const [showTimelinePicker, setShowTimelinePicker] = useState(false);

  const locations = [
    'Bengaluru', 'Chennai', 'Dehradun', 'Delhi', 'Greater Noida',
    'Hyderabad', 'Jaipur', 'Mumbai', 'Noida', 'Pune'
  ];

  const courses = [
    'BA', 'BBA', 'BCA', 'B.Pharma', 'B.Com', 'B.Sc', 'B.Tech',
    'B.Tech Lateral', 'LLB', 'MBA', 'MBBS', 'MCA', 'M.Tech', 'PGDM', 'Other'
  ];

  const budgets = [
    '₹ 80,000 - 1,00,000',
    '₹ 1,00,000 - 1,20,000',
    '₹ 1,20,000 - 1,40,000',
    '₹ 1,40,000 - 1,60,000',
    '₹ 1,60,000 - 1,80,000',
    '₹ 2,00,000 +'
  ];

  const timelines = [
    'Immediate (Next 2-3 Days)',
    'Within 1 Week',
    'Within 2 Weeks',
    'Just Enquiring / Later'
  ];

  const courseGuides = [
    {
      title: 'B.Tech (Engineering)',
      description: 'Gain admission in top engineering colleges for branches like Computer Science (CSE), AI & Machine Learning, Data Science, and Electronics.',
    },
    {
      title: 'MBA (Management)',
      description: 'Secure your seat in leading business schools for specializations in Finance, Marketing, HR, and Operations, even with a low percentile in entrance exams.',
    },
    {
      title: 'BBA & BCA',
      description: 'Find the best colleges for Bachelor of Business Administration and Bachelor of Computer Applications to build a strong foundation for your career.',
    },
    {
      title: 'Law & Other Professional Courses',
      description: 'We also provide guidance for direct admission in Law programs (LLB / BA LLB) and other professional degrees.',
    },
  ];

  const handleSubmit = () => {
    if (!formData.location || !formData.fullName || !formData.whatsappNumber) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert('Success', 'Application submitted successfully! Our team will contact you soon.');
    
    setFormData({
      location: '',
      fullName: '',
      whatsappNumber: '',
      city: '',
      tenthPercentage: '',
      twelfthPercentage: '',
      entrancePercentile: '',
      course: '',
      budget: '',
      paymentMode: '',
      timeline: '',
      parentsTalked: '',
    });
  };

  const renderPicker = (items, selectedValue, onSelect, onClose) => (
    <View style={styles.pickerOverlay}>
      <TouchableOpacity style={styles.pickerBackdrop} onPress={onClose} />
      <View style={styles.pickerModal}>
        <View style={styles.pickerHeader}>
          <Text style={styles.pickerTitle}>Select Option</Text>
          <TouchableOpacity onPress={onClose}>
            <Icon name="x" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.pickerList}>
          {items.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.pickerItem,
                selectedValue === item && styles.pickerItemSelected
              ]}
              onPress={() => {
                onSelect(item);
                onClose();
              }}
            >
              <Text style={[
                styles.pickerItemText,
                selectedValue === item && styles.pickerItemTextSelected
              ]}>
                {item}
              </Text>
              {selectedValue === item && (
                <Icon name="check" size={20} color={colors.yellow[400]} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>College Admissions</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Page Header */}
          <View style={styles.pageHeader}>
            <View style={styles.iconContainer}>
              <Icon name="award" size={36} color={colors.black} />
            </View>
            <Text style={[styles.mainTitle, { color: theme.text }]}>College Admissions - 2025</Text>
            <Text style={[styles.mainSubtitle, { color: theme.textSecondary }]}>
              Complete the form and our expert counsellors will reach out with tailored options, fee plans, and timelines
            </Text>
          </View>

          {/* Admission Form */}
          <View style={[styles.formCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
            <View style={styles.formHeader}>
              <Text style={[styles.formTitle, { color: theme.text }]}>Admission Form</Text>
              <Text style={[styles.formSubtitle, { color: theme.textSecondary }]}>Fill this quick form — it takes less than 2 minutes.</Text>
            </View>

            {/* College Location */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                College Location <Text style={styles.required}>*</Text>
              </Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setShowLocationPicker(true)}
              >
                <Text style={formData.location ? styles.selectText : styles.selectPlaceholder}>
                  {formData.location || 'Select city'}
                </Text>
                <Icon name="chevron-down" size={20} color={colors.gray[400]} />
              </TouchableOpacity>
            </View>

            {/* Full Name */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>
                Full Name <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="Your full name"
                placeholderTextColor={colors.gray[500]}
                value={formData.fullName}
                onChangeText={(text) => setFormData({...formData, fullName: text})}
              />
            </View>

            {/* WhatsApp Number */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>
                WhatsApp Number <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                placeholder="+91 12345-67890"
                placeholderTextColor={colors.gray[500]}
                keyboardType="phone-pad"
                value={formData.whatsappNumber}
                onChangeText={(text) => setFormData({...formData, whatsappNumber: text})}
              />
            </View>

            {/* City */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Address (City)</Text>
              <TextInput
                style={styles.input}
                placeholder="City"
                placeholderTextColor={colors.gray[500]}
                value={formData.city}
                onChangeText={(text) => setFormData({...formData, city: text})}
              />
            </View>

            {/* Academic Performance */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>10th Percentage (%)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 85"
                placeholderTextColor={colors.gray[500]}
                keyboardType="numeric"
                value={formData.tenthPercentage}
                onChangeText={(text) => setFormData({...formData, tenthPercentage: text})}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>12th Percentage (%)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 88"
                placeholderTextColor={colors.gray[500]}
                keyboardType="numeric"
                value={formData.twelfthPercentage}
                onChangeText={(text) => setFormData({...formData, twelfthPercentage: text})}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Entrance Exam (%)</Text>
              <TextInput
                style={styles.input}
                placeholder="JEE / NEET / CUET etc."
                placeholderTextColor={colors.gray[500]}
                value={formData.entrancePercentile}
                onChangeText={(text) => setFormData({...formData, entrancePercentile: text})}
              />
            </View>

            {/* Course */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Course Applying for</Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setShowCoursePicker(true)}
              >
                <Text style={formData.course ? styles.selectText : styles.selectPlaceholder}>
                  {formData.course || 'Select course'}
                </Text>
                <Icon name="chevron-down" size={20} color={colors.gray[400]} />
              </TouchableOpacity>
            </View>

            {/* Budget */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>College Budget (per year)</Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setShowBudgetPicker(true)}
              >
                <Text style={formData.budget ? styles.selectText : styles.selectPlaceholder}>
                  {formData.budget || 'Select budget'}
                </Text>
                <Icon name="chevron-down" size={20} color={colors.gray[400]} />
              </TouchableOpacity>
            </View>

            {/* Payment Mode */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Mode of Fees Payment</Text>
              <TouchableOpacity
                style={[styles.radioOption, formData.paymentMode === 'full' && styles.radioOptionSelected]}
                onPress={() => setFormData({...formData, paymentMode: 'full'})}
              >
                <View style={styles.radio}>
                  {formData.paymentMode === 'full' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Full Cash</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioOption, formData.paymentMode === 'loan' && styles.radioOptionSelected]}
                onPress={() => setFormData({...formData, paymentMode: 'loan'})}
              >
                <View style={styles.radio}>
                  {formData.paymentMode === 'loan' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Education Loan</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioOption, formData.paymentMode === 'bihar' && styles.radioOptionSelected]}
                onPress={() => setFormData({...formData, paymentMode: 'bihar'})}
              >
                <View style={styles.radio}>
                  {formData.paymentMode === 'bihar' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Bihar Student Credit Card</Text>
              </TouchableOpacity>
            </View>

            {/* Timeline */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Admission Timeline</Text>
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => setShowTimelinePicker(true)}
              >
                <Text style={formData.timeline ? styles.selectText : styles.selectPlaceholder}>
                  {formData.timeline || 'Select timeline'}
                </Text>
                <Icon name="chevron-down" size={20} color={colors.gray[400]} />
              </TouchableOpacity>
            </View>

            {/* Parents Talked */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Have You Talked To Your Parents About Admission?</Text>
              <TouchableOpacity
                style={[styles.radioOption, formData.parentsTalked === 'yes' && styles.radioOptionSelected]}
                onPress={() => setFormData({...formData, parentsTalked: 'yes'})}
              >
                <View style={styles.radio}>
                  {formData.parentsTalked === 'yes' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Yes, Parents Are Ready</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioOption, formData.parentsTalked === 'no' && styles.radioOptionSelected]}
                onPress={() => setFormData({...formData, parentsTalked: 'no'})}
              >
                <View style={styles.radio}>
                  {formData.parentsTalked === 'no' && <View style={styles.radioInner} />}
                </View>
                <Text style={styles.radioLabel}>Not Yet</Text>
              </TouchableOpacity>
            </View>

            {/* Submit Button */}
            <Button onPress={handleSubmit} style={styles.submitButton}>
              Submit Application
            </Button>
          </View>

          {/* Trust Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Your Trusted Partner for Direct College Admissions in India
            </Text>
            <Text style={styles.sectionText}>
              Navigating the college admission landscape in India can be overwhelming. At Underrated Coder, we simplify this journey. Our team of experienced education consultants provides personalized counselling to help students and parents find the perfect university. We specialize in securing "direct admission" into top-tier private colleges and universities across the country for the 2026 academic batch.
            </Text>
          </View>

          {/* Course Guidance */}
          <View style={styles.guidanceCard}>
            <Text style={styles.guidanceTitle}>
              Admission Guidance for a Wide Range of Courses
            </Text>
            <Text style={styles.guidanceSubtitle}>
              We offer expert admission support for some of the most sought-after undergraduate and postgraduate programs in India, including:
            </Text>
            <View style={styles.coursesList}>
              {courseGuides.map((course, index) => (
                <View key={index} style={styles.courseGuideItem}>
                  <Icon name="check-circle" size={20} color={colors.yellow[400]} />
                  <View style={styles.courseGuideContent}>
                    <Text style={styles.courseGuideTitle}>{course.title}:</Text>
                    <Text style={styles.courseGuideText}>{course.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Why Choose */}
          <View style={styles.guidanceCard}>
            <Text style={styles.guidanceTitle}>
              Why Choose Our Admission Counselling Service?
            </Text>
            <Text style={styles.guidanceText}>
              Our pan-India network and deep understanding of the admission process in major educational hubs like{' '}
              <Text style={styles.highlight}>Delhi NCR, Bangalore, Pune, Mumbai, and Hyderabad</Text>{' '}
              give us a unique edge. We provide one-on-one guidance, from university selection and application support to navigating the complexities of "management quota admissions". Our mission is to ensure you find the right college that aligns with your career aspirations.
            </Text>
            <View style={styles.ctaBanner}>
              <Text style={styles.ctaBannerText}>
                Fill out the form above to start a conversation with our admission experts today and take the first confident step towards a bright academic future.
              </Text>
            </View>
          </View>

          {/* Cities */}
          <View style={styles.citiesCard}>
            <View style={styles.citiesHeader}>
              <Icon name="map-pin" size={20} color={colors.yellow[400]} />
              <Text style={styles.citiesTitle}>Cities We Serve</Text>
            </View>
            <View style={styles.citiesGrid}>
              {locations.map((location, index) => (
                <View key={index} style={styles.cityItem}>
                  <Text style={styles.cityText}>{location}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Final CTA */}
          <View style={styles.finalCta}>
            <Icon name="award" size={48} color={colors.black} />
            <Text style={styles.finalCtaTitle}>Ready to Get Started?</Text>
            <Text style={styles.finalCtaText}>
              Our counsellors are available to help you find the perfect college match
            </Text>
            <Button
              onPress={() => {}}
              style={styles.finalCtaButton}
              variant="outline"
            >
              Fill Application Form ↑
            </Button>
          </View>
        </View>
      </ScrollView>

      {/* Pickers */}
      {showLocationPicker && renderPicker(
        locations,
        formData.location,
        (value) => setFormData({...formData, location: value}),
        () => setShowLocationPicker(false)
      )}
      {showCoursePicker && renderPicker(
        courses,
        formData.course,
        (value) => setFormData({...formData, course: value}),
        () => setShowCoursePicker(false)
      )}
      {showBudgetPicker && renderPicker(
        budgets,
        formData.budget,
        (value) => setFormData({...formData, budget: value}),
        () => setShowBudgetPicker(false)
      )}
      {showTimelinePicker && renderPicker(
        timelines,
        formData.timeline,
        (value) => setFormData({...formData, timeline: value}),
        () => setShowTimelinePicker(false)
      )}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  backButton: {
    padding: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  placeholder: {
    width: 40,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing['6xl'],
  },
  pageHeader: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  mainTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  mainSubtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    textAlign: 'center',
    lineHeight: fontSize.sm * 1.5,
  },
  formCard: {
    backgroundColor: colors.gray[900],
    borderRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.gray[800],
    marginBottom: spacing['3xl'],
  },
  formHeader: {
    marginBottom: spacing['2xl'],
  },
  formTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  formSubtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  required: {
    color: colors.red[500],
  },
  input: {
    backgroundColor: colors.gray[800],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontSize: fontSize.base,
    color: colors.white,
  },
  selectInput: {
    backgroundColor: colors.gray[800],
    borderWidth: 1,
    borderColor: colors.gray[700],
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectText: {
    fontSize: fontSize.base,
    color: colors.white,
  },
  selectPlaceholder: {
    fontSize: fontSize.base,
    color: colors.gray[500],
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray[800],
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  radioOptionSelected: {
    borderWidth: 1,
    borderColor: colors.yellow[400],
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: colors.yellow[400],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: borderRadius.full,
    backgroundColor: colors.yellow[400],
  },
  radioLabel: {
    fontSize: fontSize.sm,
    color: colors.white,
    flex: 1,
  },
  submitButton: {
    marginTop: spacing.lg,
    paddingVertical: spacing.lg,
  },
  section: {
    marginBottom: spacing['3xl'],
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  sectionText: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    lineHeight: fontSize.sm * 1.6,
    textAlign: 'center',
  },
  guidanceCard: {
    backgroundColor: colors.gray[900],
    borderRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.gray[800],
    marginBottom: spacing['3xl'],
  },
  guidanceTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.lg,
  },
  guidanceSubtitle: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    marginBottom: spacing['2xl'],
    lineHeight: fontSize.sm * 1.6,
  },
  guidanceText: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    marginBottom: spacing.lg,
    lineHeight: fontSize.sm * 1.6,
  },
  highlight: {
    color: colors.yellow[400],
    fontWeight: fontWeight.semibold,
  },
  coursesList: {
    gap: spacing.lg,
  },
  courseGuideItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  courseGuideContent: {
    flex: 1,
  },
  courseGuideTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  courseGuideText: {
    fontSize: fontSize.sm,
    color: colors.gray[400],
    marginTop: spacing.xs,
    lineHeight: fontSize.sm * 1.5,
  },
  ctaBanner: {
    backgroundColor: colors.yellow[400],
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  ctaBannerText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.black,
    textAlign: 'center',
    lineHeight: fontSize.sm * 1.5,
  },
  citiesCard: {
    backgroundColor: colors.gray[900],
    borderRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
    borderWidth: 1,
    borderColor: colors.gray[800],
    marginBottom: spacing['3xl'],
  },
  citiesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  citiesTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.white,
  },
  citiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  cityItem: {
    backgroundColor: colors.gray[800],
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    width: '48%',
    alignItems: 'center',
  },
  cityText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.white,
  },
  finalCta: {
    backgroundColor: colors.yellow[400],
    borderRadius: borderRadius['2xl'],
    padding: spacing['3xl'],
    alignItems: 'center',
  },
  finalCtaTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.black,
    color: colors.black,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  finalCtaText: {
    fontSize: fontSize.sm,
    color: colors.black,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  finalCtaButton: {
    backgroundColor: colors.black,
    borderWidth: 0,
  },
  pickerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  pickerBackdrop: {
    flex: 1,
  },
  pickerModal: {
    backgroundColor: colors.gray[900],
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    maxHeight: '70%',
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  pickerTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  pickerList: {
    maxHeight: 400,
  },
  pickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[800],
  },
  pickerItemSelected: {
    backgroundColor: colors.gray[800],
  },
  pickerItemText: {
    fontSize: fontSize.base,
    color: colors.white,
    flex: 1,
  },
  pickerItemTextSelected: {
    color: colors.yellow[400],
    fontWeight: fontWeight.semibold,
  },
});
