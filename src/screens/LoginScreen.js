import React from 'react';
import { Pressable, Text, View } from 'react-native';
import AuthTextField from '../components/AuthTextField';
import styles from '../styles/loginStyles';

export default function LoginScreen() {
  return (
    <View testID="fid:1284:225" style={styles.screen}>
      <View testID="fid:1284:226" style={styles.background}>
        <View testID="fid:1284:227" style={styles.content}>
          <View testID="fid:1284:228" style={styles.authBackground} />
          <Text testID="fid:1284:229" style={styles.heading}>welcome back !</Text>
          <Text testID="fid:1284:230" numberOfLines={1} style={styles.subtitle}>Please verify your identity to proceed</Text>
          <View style={styles.form}>
            <AuthTextField label="Email" testID="fid:1284:234" rectangleId="fid:I1284:234;68:273" labelId="fid:I1284:234;51:152" />
            <View style={styles.passwordField}>
              <AuthTextField label="Password" testID="fid:1284:235" rectangleId="fid:I1284:235;68:273" labelId="fid:I1284:235;51:152" secureTextEntry />
            </View>
            <Pressable testID="fid:1284:233" accessibilityRole="button" style={styles.forgotButton}>
              <Text testID="fid:1284:233:text" style={styles.forgotText}>Forget your password ?</Text>
            </Pressable>
            <Pressable testID="fid:1284:231" accessibilityRole="button" style={styles.loginButton}>
              <View testID="fid:I1284:231;31:101" style={styles.buttonFill} />
              <Text testID="fid:I1284:231;31:104" style={styles.loginLabel}>Login</Text>
            </Pressable>
            <Pressable testID="fid:1284:232" accessibilityRole="button" style={styles.signupButton}>
              <Text testID="fid:1284:232:text" style={styles.signupText}>Dont have an account ?</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}
