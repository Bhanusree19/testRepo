import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';

export function AuthTextField({ id, label, secureTextEntry = false, value, onChangeText }) {
  return (
    <View testID={`fid:${id}`} style={[styles.instance, id === '1284:235' && styles.passwordInstance]}>
      <View testID={`fid:${id === '1284:234' ? 'I1284:234;68:273' : 'I1284:235;68:273'}`} style={styles.field}>
        <TextInput
          testID={`fid:${id === '1284:234' ? 'I1284:234;51:152' : 'I1284:235;51:152'}`}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          placeholder={label}
          placeholderTextColor={colors.text}
          style={styles.input}
          accessibilityLabel={label}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
}

const styles = {
  instance: { width: 308, height: 56 },
  passwordInstance: { marginTop: 15 },
  field: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: colors.inputBackground,
    justifyContent: 'center',
    paddingHorizontal: 7,
  },
  input: {
    padding: 0,
    margin: 0,
    color: colors.text,
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
    fontSize: 16,
    fontWeight: '510',
    lineHeight: 19.09,
    height: 26,
  },
};
