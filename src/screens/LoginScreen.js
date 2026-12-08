import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthTextField } from '../components/AuthTextField';
import { colors } from '../theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View testID="fid:1284:225" style={styles.root}>
      <View testID="fid:1284:226" style={styles.content}>
        <View testID="fid:1284:227" style={styles.pageContent}>
          <View testID="fid:1284:228" style={styles.authBackground} />

          <View style={styles.copyBlock}>
            <Text testID="fid:1284:229" style={styles.title}>welcome back !</Text>
            <Text testID="fid:1284:230" style={styles.subtitle}>Please verify your identity to proceed</Text>
          </View>

          <View style={styles.formBlock}>
            <AuthTextField id="1284:234" label="Email" value={email} onChangeText={setEmail} />
            <AuthTextField id="1284:235" label="Password" value={password} onChangeText={setPassword} secureTextEntry />

            <Pressable testID="fid:1284:233" accessibilityRole="link" style={styles.forgotButton}>
              <Text testID="fid:1284:233" style={styles.forgotText}>Forget your password ?</Text>
            </Pressable>

            <Pressable testID="fid:1284:231" accessibilityRole="button" style={styles.loginInstance}>
              <View testID="fid:I1284:231;31:101" style={styles.loginButton}>
                <Text testID="fid:I1284:231;31:104" style={styles.loginText}>Login</Text>
              </View>
            </Pressable>

            <Text testID="fid:1284:232" style={styles.accountText}>Dont have an account ?</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const sfPro = '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, alignItems: 'center' },
  content: { width: '100%', maxWidth: 402, minHeight: 874, flex: 1 },
  pageContent: { flex: 1, position: 'relative', backgroundColor: colors.background, paddingTop: 221 },
  authBackground: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.background },
  copyBlock: { marginLeft: 41 },
  title: { color: colors.text, fontFamily: sfPro, fontSize: 45, fontWeight: '700', lineHeight: 53.7, height: 62 },
  subtitle: { color: colors.text, fontFamily: sfPro, fontSize: 24, fontWeight: '510', lineHeight: 28.64, height: 44, marginLeft: 7, marginTop: 5 },
  formBlock: { marginTop: 75, alignItems: 'center' },
  forgotButton: { alignSelf: 'flex-start', marginLeft: 175, marginTop: 15, height: 23 },
  forgotText: { color: colors.accent, fontFamily: sfPro, fontSize: 16, fontWeight: '510', lineHeight: 19.09 },
  loginInstance: { width: 308, height: 56, marginTop: 52 },
  loginButton: { width: '100%', height: '100%', borderRadius: 10, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  loginText: { color: colors.inverseText, fontFamily: sfPro, fontSize: 24, fontWeight: '510', lineHeight: 28.64 },
  accountText: { color: colors.text, fontFamily: sfPro, fontSize: 16, fontWeight: '510', lineHeight: 19.09, height: 26, marginTop: 15 },
});
