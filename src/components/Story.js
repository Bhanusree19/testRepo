import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const palette = [
  ['#d9bf9e', '#755f48'], ['#c1dcc4', '#406953'], ['#e6bb9d', '#9e6049'], ['#c6d5df', '#566f84'], ['#e0bea7', '#8a644f'],
];

export default function Story({ id, name, index }) {
  const [light, dark] = palette[index];
  return (
    <View testID={`fid:${id}`} style={styles.story}>
      <View testID={`fid:${id + 1}`} style={[styles.ring, { borderColor: index === 2 ? '#ff4641' : '#585df9' }]}>
        <View testID={`fid:${id + 2}`} style={[styles.photo, { backgroundColor: light }]}>
          <View style={[styles.hill, { backgroundColor: dark }]} />
          <View style={styles.sun} />
        </View>
      </View>
      <Text testID={`fid:${id + 3}`} style={styles.label}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  story: { width: 68, height: 88, alignItems: 'center' },
  ring: { width: 68, height: 68, borderWidth: 2, borderRadius: 100, justifyContent: 'center', alignItems: 'center', borderRightColor: '#ff908d', borderBottomColor: '#ffdbda' },
  photo: { width: 54, height: 54, borderRadius: 100, overflow: 'hidden', justifyContent: 'flex-end' },
  hill: { height: 21, width: 64, borderTopLeftRadius: 34, transform: [{ rotate: '-10deg' }] },
  sun: { position: 'absolute', width: 10, height: 10, borderRadius: 5, right: 9, top: 10, backgroundColor: 'rgba(255,255,255,.78)' },
  label: { marginTop: 7, fontFamily: 'Roboto_400Regular', fontSize: 12, lineHeight: 14.06, letterSpacing: .24, color: '#091d60', textAlign: 'center' },
});
