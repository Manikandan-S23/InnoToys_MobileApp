// /**
//  * Screen 5 — Signup
//  * ------------------
//  * Collects: User name, Email id, Child name + age (only "if applicable" —
//  * i.e. only when one of the selected roles is Parent or Teacher),
//  * Set password, Confirm password.
//  *
//  * On "Confirm", this bundles everything gathered across the wizard
//  * (petName + roles from OnboardingContext, plus the fields below) into
//  * one AuthContext.signUp(...) call. After that succeeds, AuthContext.user
//  * is set (with `mode: null`), and RootNavigator automatically advances to
//  * the Choose Mode screen — no manual navigation needed here.
//  */
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   SafeAreaView,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import { colors, spacing } from '../../theme/theme';
// import FieldInput from '../../components/FieldInput';
// import PillButton from '../../components/PillButton';
// import { useAuth } from '../../context/AuthContext';
// import { useOnboarding, CHILD_RELATED_ROLES } from '../../context/OnboardingContext';

// export default function RegisterScreen() {
//   const { signUp } = useAuth();
//   const { petName, roles } = useOnboarding();

//   // Only ask about a child if the user picked a role that implies caring
//   // for one day to day (Parent / Teacher).
//   const showChildFields = roles.some((r) => CHILD_RELATED_ROLES.includes(r));

//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [kidName, setKidName] = useState('');
//   const [age, setAge] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const onConfirm = async () => {
//     setError('');
//     if (password !== confirmPassword) {
//       setError('Passwords don\u2019t match.');
//       return;
//     }
//     setLoading(true);
//     try {
//       await signUp({
//         name: name.trim(),
//         email: email.trim(),
//         password,
//         roles,
//         petName: petName.trim(),
//         kidName: showChildFields ? kidName.trim() : null,
//         age: showChildFields ? age.trim() : null,
//       });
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
//       <SafeAreaView style={styles.flex}>
//         <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
//           <Text style={styles.title}>Signup</Text>

//           <FieldInput label="User name" placeholder="Enter your name" value={name} onChangeText={setName} />

//           <FieldInput
//             label="Email id"
//             placeholder="Enter your email id"
//             autoCapitalize="none"
//             keyboardType="email-address"
//             value={email}
//             onChangeText={setEmail}
//           />

//           {showChildFields && (
//             <>
//               <FieldInput
//                 label="Child name"
//                 placeholder="Enter your kid name"
//                 value={kidName}
//                 onChangeText={setKidName}
//               />
//               <FieldInput
//                 label="Child age"
//                 placeholder="Enter your kid age"
//                 keyboardType="number-pad"
//                 value={age}
//                 onChangeText={setAge}
//               />
//             </>
//           )}

//           <FieldInput
//             label="Set password"
//             placeholder="Enter password"
//             secureToggle
//             value={password}
//             onChangeText={setPassword}
//           />
//           <FieldInput
//             label="Confirm password"
//             placeholder="Enter password"
//             secureToggle
//             value={confirmPassword}
//             onChangeText={setConfirmPassword}
//           />

//           {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

//           <PillButton title="Confirm" onPress={onConfirm} loading={loading} />
//         </ScrollView>
//       </SafeAreaView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1, backgroundColor: colors.sand },
//   scroll: { paddingHorizontal: spacing(3), paddingTop: spacing(5), paddingBottom: spacing(5) },
//   title: { fontSize: 26, fontWeight: '800', color: colors.ink, marginBottom: spacing(3) },
//   errorBanner: { color: colors.danger, fontSize: 13, marginBottom: spacing(1.5), textAlign: 'center' },
// });


/**
 * Screen 5 — Signup
 * ------------------
 * Collects: User name, Email id, Child name + age (only "if applicable" —
 * i.e. only when one of the selected roles is Parent or Teacher),
 * Set password, Confirm password.
 *
 * On "Confirm", this bundles everything gathered across the wizard
 * (petName + roles from OnboardingContext, plus the fields below) into
 * one AuthContext.signUp(...) call. That call saves the account but does
 * NOT sign the user in — after it succeeds, we navigate to the Login
 * screen so the user signs in with their new email/password.
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, spacing } from '../../theme/theme';
import FieldInput from '../../components/FieldInput';
import PillButton from '../../components/PillButton';
import { useAuth } from '../../context/AuthContext';
import { useOnboarding, CHILD_RELATED_ROLES } from '../../context/OnboardingContext';

export default function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const { petName, roles } = useOnboarding();

  // Only ask about a child if the user picked a role that implies caring
  // for one day to day (Parent / Teacher).
  const showChildFields = roles.some((r) => CHILD_RELATED_ROLES.includes(r));

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [kidName, setKidName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onConfirm = async () => {
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords don\u2019t match.');
      return;
    }
    setLoading(true);
    try {
      await signUp({
        name: name.trim(),
        email: email.trim(),
        password,
        roles,
        petName: petName.trim(),
        kidName: showChildFields ? kidName.trim() : null,
        age: showChildFields ? age.trim() : null,
      });
      // Account created — send them to Login to sign in with it.
      // "replace" so they can't swipe back into the signup wizard.
      navigation.replace('SignIn', { justRegisteredEmail: email.trim() });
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
      <SafeAreaView style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Signup</Text>

          <FieldInput label="User name" placeholder="Enter your name" value={name} onChangeText={setName} />

          <FieldInput
            label="Email id"
            placeholder="Enter your email id"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          {showChildFields && (
            <>
              <FieldInput
                label="Child name"
                placeholder="Enter your kid name"
                value={kidName}
                onChangeText={setKidName}
              />
              <FieldInput
                label="Child age"
                placeholder="Enter your kid age"
                keyboardType="number-pad"
                value={age}
                onChangeText={setAge}
              />
            </>
          )}

          <FieldInput
            label="Set password"
            placeholder="Enter password"
            secureToggle
            value={password}
            onChangeText={setPassword}
          />
          <FieldInput
            label="Confirm password"
            placeholder="Enter password"
            secureToggle
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

          <PillButton title="Confirm" onPress={onConfirm} loading={loading} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.sand },
  scroll: { paddingHorizontal: spacing(3), paddingTop: spacing(5), paddingBottom: spacing(5) },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink, marginBottom: spacing(3) },
  errorBanner: { color: colors.danger, fontSize: 13, marginBottom: spacing(1.5), textAlign: 'center' },
});