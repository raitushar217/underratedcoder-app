import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import Svg, { Path } from 'react-native-svg';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../styles/colors';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const GoogleIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <Path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <Path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <Path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </Svg>
);

export const Login = ({ navigation }) => {
  const { theme } = useTheme();
  const { signInWithGoogle, user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithGoogle();
      
      if (result.success) {
        Alert.alert('Success', 'Signed in successfully!');
        navigation.navigate('Home');
      } else {
        Alert.alert('Error', result.error || 'Failed to sign in with Google');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    console.log('Login attempt:', formData);
    Alert.alert('Success', 'Login successful!');
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'signup') {
      navigation.navigate('Signup');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.time}>9:41</Text>
          <View style={styles.statusIcons}>
            <View style={styles.signalBars}>
              <View style={[styles.bar, { opacity: 0.6 }]} />
              <View style={[styles.bar, { opacity: 0.8 }]} />
              <View style={[styles.bar, { opacity: 1 }]} />
            </View>
            <View style={styles.battery}>
              <View style={styles.batteryDot} />
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={[styles.title, { color: theme.text }]}>Welcome</Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Sign in to access your account</Text>
            </View>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => navigation.goBack()}
            >
              <Icon name="x" size={28} color={theme.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Google Login */}
          <TouchableOpacity 
            style={[styles.googleButton, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
            onPress={handleGoogleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={colors.yellow[400]} />
            ) : (
              <>
                <GoogleIcon />
                <Text style={[styles.googleButtonText, { color: theme.text }]}>Continue with Google</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
            <Text style={[styles.dividerText, { color: theme.textSecondary }]}>OR CONTINUE WITH EMAIL</Text>
            <View style={[styles.dividerLine, { backgroundColor: theme.border }]} />
          </View>

          {/* Tab Buttons */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tab,
                styles.tabLeft,
                activeTab === 'signin' && styles.tabActive,
              ]}
              onPress={() => handleTabChange('signin')}
            >
              <Text style={[
                styles.tabText,
                activeTab === 'signin' && styles.tabTextActive,
              ]}>
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tab,
                styles.tabRight,
                activeTab === 'signup' && styles.tabActive,
              ]}
              onPress={() => handleTabChange('signup')}
            >
              <Text style={[
                styles.tabText,
                activeTab === 'signup' && styles.tabTextActive,
              ]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Login Form */}
          <View style={styles.form}>
            <View style={styles.formField}>
              <Text style={styles.label}>Email</Text>
              <Input
                keyboardType="email-address"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                icon={<Icon name="mail" size={24} color={colors.gray[400]} />}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.formField}>
              <View style={styles.passwordHeader}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Text style={styles.showButton}>Show</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.passwordContainer}>
                <Input
                  secureTextEntry={!showPassword}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChangeText={(text) => handleInputChange('password', text)}
                  icon={<Icon name="key" size={24} color={colors.gray[400]} />}
                  autoCapitalize="none"
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Icon 
                    name={showPassword ? 'eye-off' : 'eye'} 
                    size={24} 
                    color={colors.gray[400]} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <Button onPress={handleSubmit} style={styles.submitButton}>
              Sign in
            </Button>
          </View>

          {/* Terms */}
          <View style={styles.terms}>
            <Text style={styles.termsText}>
              By continuing, you agree to our{' '}
              <Text style={styles.termsLink}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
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
  statusBar: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing['2xl'],
    backgroundColor: colors.black,
  },
  time: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.white,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  signalBars: {
    flexDirection: 'row',
    gap: 4,
  },
  bar: {
    width: 4,
    height: 12,
    backgroundColor: colors.white,
    borderRadius: borderRadius.full,
  },
  battery: {
    width: 24,
    height: 12,
    backgroundColor: colors.yellow[400],
    borderRadius: borderRadius.sm,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  batteryDot: {
    width: 4,
    height: 4,
    backgroundColor: colors.black,
    borderRadius: borderRadius.full,
    marginRight: 2,
  },
  content: {
    paddingHorizontal: spacing['3xl'],
    paddingVertical: spacing['4xl'],
    marginTop: spacing['6xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing['4xl'],
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.black,
    color: colors.white,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
  },
  closeButton: {
    padding: spacing.md,
    borderRadius: borderRadius['2xl'],
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: colors.gray[600],
    backgroundColor: colors.black,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius['2xl'],
    marginBottom: spacing['3xl'],
    minHeight: 56,
    gap: spacing.lg,
  },
  googleButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.white,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing['3xl'],
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gray[700],
  },
  dividerText: {
    paddingHorizontal: spacing['2xl'],
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[500],
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: spacing['3xl'],
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray[800],
    minHeight: 56,
  },
  tabLeft: {
    borderTopLeftRadius: borderRadius['2xl'],
    borderBottomLeftRadius: borderRadius['2xl'],
    borderRightWidth: 1,
    borderRightColor: colors.gray[600],
  },
  tabRight: {
    borderTopRightRadius: borderRadius['2xl'],
    borderBottomRightRadius: borderRadius['2xl'],
  },
  tabActive: {
    backgroundColor: colors.yellow[400],
  },
  tabText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.gray[400],
  },
  tabTextActive: {
    color: colors.black,
  },
  form: {
    gap: spacing['3xl'],
  },
  formField: {
    gap: spacing.md,
  },
  label: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.white,
  },
  passwordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  showButton: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[400],
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: spacing.lg,
    top: '50%',
    transform: [{ translateY: -12 }],
    padding: spacing.sm,
  },
  submitButton: {
    marginTop: spacing.lg,
  },
  terms: {
    marginTop: spacing['4xl'],
    alignItems: 'center',
  },
  termsText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.gray[500],
    textAlign: 'center',
    lineHeight: fontSize.base * 1.6,
  },
  termsLink: {
    color: colors.gray[400],
    textDecorationLine: 'underline',
  },
});
