import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors, fontFamily } from '../theme/tokens';
import styles from '../styles/loginStyles';

export default function AuthTextField({ label, testID, rectangleId, labelId, secureTextEntry = false }) {
  return (
    <View testID={testID} style={styles.fieldInstance}>
      <View testID={rectangleId} style={styles.field} />
      <Text testID={labelId} pointerEvents="none" style={[styles.fieldLabel, { fontFamily }]}>{label}</Text>
      <TextInput
        testID={`${testID}:input`}
        accessibilityLabel={label}
        secureTextEntry={secureTextEntry}
        style={[styles.fieldInput, { fontFamily }]}
      />
    </View>
  );
}
