// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   Pressable,
// } from 'react-native';
// import { colors, spacing } from '../theme/theme';
// import BlockLogo from '../components/BlockLogo';
// import FieldInput from '../components/FieldInput';
// import PillButton from '../components/PillButton';
// import { useAuth } from '../context/AuthContext';

// export default function SignInScreen({ navigation }) {
//   const { signIn } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const onSubmit = async () => {
//     setError('');
//     setLoading(true);
//     try {
//       await signIn(email.trim(), password);
//       // AuthProvider's `user` state flips on success; RootNavigator
//       // watches that and swaps to the Dashboard automatically.
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.flex}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scroll}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.header}>
//           <BlockLogo size={72} />
//         </View>

//         <Text style={styles.title}>Welcome back</Text>
//         <Text style={styles.subtitle}>Sign in to see what's new on the shelf.</Text>

//         <FieldInput
//           label="Email"
//           placeholder="you@example.com"
//           autoCapitalize="none"
//           keyboardType="email-address"
//           value={email}
//           onChangeText={setEmail}
//         />
//         <FieldInput
//           label="Password"
//           placeholder="••••••••"
//           secureToggle
//           value={password}
//           onChangeText={setPassword}
//         />

//         {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

//         <Pressable
//           onPress={() => navigation.navigate('ForgotPassword')}
//           style={styles.forgotLink}
//         >
//           <Text style={styles.forgotText}>Forgot password?</Text>
//         </Pressable>

//         <PillButton title="Sign in" onPress={onSubmit} loading={loading} />

//         <View style={styles.footerRow}>
//           <Text style={styles.footerText}>New to InnoToys? </Text>
//           <Pressable onPress={() => navigation.navigate('Onboarding')}>
//             <Text style={styles.footerLink}>Create an account</Text>
//           </Pressable>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1, backgroundColor: colors.sand },
//   scroll: {
//     flexGrow: 1,
//     paddingHorizontal: spacing(3),
//     paddingTop: spacing(8),
//     paddingBottom: spacing(4),
//   },
//   header: { alignItems: 'center', marginBottom: spacing(4) },
//   title: {
//     fontSize: 28,
//     fontWeight: '800',
//     color: colors.ink,
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 15,
//     color: colors.slate,
//     textAlign: 'center',
//     marginTop: 6,
//     marginBottom: spacing(4),
//   },
//   errorBanner: {
//     color: colors.danger,
//     fontSize: 13,
//     marginBottom: spacing(2),
//     textAlign: 'center',
//   },
//   forgotLink: { alignSelf: 'flex-end', marginBottom: spacing(3) },
//   forgotText: { color: colors.cobalt, fontWeight: '600', fontSize: 13 },
//   footerRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: spacing(4),
//   },
//   footerText: { color: colors.slate, fontSize: 14 },
//   footerLink: { color: colors.cobalt, fontWeight: '700', fontSize: 14 },
// });



import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
} from 'react-native';
import { colors, spacing } from '../theme/theme';
import BlockLogo from '../components/BlockLogo';
import FieldInput from '../components/FieldInput';
import PillButton from '../components/PillButton';
import { useAuth } from '../context/AuthContext';

export default function SignInScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      // AuthProvider's `user` state flips on success; RootNavigator
      // watches that and swaps to the Dashboard automatically.
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <BlockLogo size={72} />
        </View>

        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to see what's new on the shelf.</Text>

        <FieldInput
          label="Email"
          placeholder="you@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <FieldInput
          label="Password"
          placeholder="••••••••"
          secureToggle
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

        <Pressable
          onPress={() => navigation.navigate('ForgotPassword')}
          style={styles.forgotLink}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>

        <PillButton title="Sign in" onPress={onSubmit} loading={loading} />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New to InnoToys? </Text>
          <Pressable onPress={() => navigation.navigate('AssembleToy')}>
            <Text style={styles.footerLink}>Create an account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing(3),
    paddingTop: spacing(8),
    paddingBottom: spacing(4),
  },
  header: { alignItems: 'center', marginBottom: spacing(4) },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.ink,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: colors.slate,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: spacing(4),
  },
  errorBanner: {
    color: colors.danger,
    fontSize: 13,
    marginBottom: spacing(2),
    textAlign: 'center',
  },
  forgotLink: { alignSelf: 'flex-end', marginBottom: spacing(3) },
  forgotText: { color: colors.cobalt, fontWeight: '600', fontSize: 13 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing(4),
  },
  footerText: { color: colors.slate, fontSize: 14 },
  footerLink: { color: colors.cobalt, fontWeight: '700', fontSize: 14 },
});