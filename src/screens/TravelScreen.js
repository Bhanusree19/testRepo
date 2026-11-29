import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Story from '../components/Story';
import { colors } from '../theme/tokens';

const stories = [
  { id: 54, name: 'India', index: 0 }, { id: 42, name: 'India', index: 1 }, { id: 46, name: 'India', index: 2 }, { id: 38, name: 'India', index: 3 }, { id: 50, name: 'Kerala', index: 4 },
];

function PinIcon({ testID, vectorTestID, white = false }) {
  return <View testID={testID} style={[styles.pin, { borderColor: white ? '#fff' : colors.indigo }]}><View testID={vectorTestID} style={[styles.pinDot, { backgroundColor: white ? '#fff' : colors.indigo }]} /></View>;
}

function Menu() {
  return <View testID="fid:1277:58" style={styles.menu}><View testID="fid:1277:62" style={[styles.menuLine, { width: 19, alignSelf: 'flex-end' }]} /><View testID="fid:1277:61" style={[styles.menuLine, { width: 28 }]} /><View testID="fid:1277:60" style={[styles.menuLine, { width: 14, alignSelf: 'flex-end' }]} /></View>;
}

export default function TravelScreen() {
  const { width } = useWindowDimensions();
  const scale = Math.min(1, width / 376);
  return (
    <View testID="fid:1277:4" style={styles.screen}>
      <View style={[styles.canvas, { width: 376, transform: [{ scale }], transformOrigin: 'top left' }]}>
        <View testID="fid:1277:5" style={styles.background}>
          <View testID="fid:1277:6" style={styles.blueField} />
          <View testID="fid:1277:7" style={styles.whiteField} />
        </View>

        <View testID="fid:1277:32" style={styles.header}>
          <View testID="fid:1277:33" style={styles.greeting}><Text testID="fid:1277:34" style={styles.hi}>Hi,</Text><Text testID="fid:1277:35" style={styles.hi}>Himanshu!</Text></View>
          <Text testID="fid:1277:36" style={styles.title}>Let’s travel</Text>
        </View>
        <Menu />

        <ScrollView testID="fid:1277:37" horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stories} style={styles.storyScroller}>
          {stories.map((story) => <Story key={story.id} {...story} />)}
        </ScrollView>

        <Pressable testID="fid:1277:63" style={styles.profileCard} accessibilityRole="button">
          <View testID="fid:1277:64" style={styles.profileFill} />
          <View testID="fid:1277:72" style={styles.profileText}><View testID="fid:1277:73"><View style={styles.profileTitleRow}><Text testID="fid:1277:74" style={styles.profileTitle}>Complete Profile</Text><Text testID="fid:1277:75" style={styles.emoji}> 😊</Text></View><Text testID="fid:1277:76" style={styles.profileInfo}>Complete your personal information</Text></View></View>
          <View testID="fid:1277:65" style={styles.profileButton}><View testID="fid:1277:66" style={styles.profileCircle} /><View testID="fid:1277:67" style={styles.arrow}><View testID="fid:1277:70" style={styles.arrowLine} /><View testID="fid:1277:71" style={styles.arrowHead} /></View></View>
        </Pressable>

        <View testID="fid:1277:26" style={styles.searchInfo}><PinIcon testID="fid:1277:28" vectorTestID="fid:1277:29" white /><Text testID="fid:1277:27" style={styles.searchText}>40+ best locations found near you</Text></View>

        <View testID="fid:1277:11" style={styles.eventArea}>
          <View testID="fid:1277:12" style={styles.eventContent}>
            <View testID="fid:1277:13" style={styles.cover}><View style={styles.coverMountain} /><View style={styles.coverSun} /></View>
            <View testID="fid:1277:14" style={styles.locationContent}>
              <Text testID="fid:1277:18" style={styles.locationTitle}>Red River National Park</Text>
              <View style={styles.placeRow}><PinIcon testID="fid:1277:20" vectorTestID="fid:1277:21" /><Text testID="fid:1277:19" style={styles.place}>Mumbai, India</Text></View>
              <Pressable testID="fid:1277:15" style={styles.locationButton} accessibilityRole="button"><View testID="fid:1277:16" style={styles.buttonFill} /><Text testID="fid:1277:17" style={styles.buttonText}>View Location</Text></Pressable>
            </View>
          </View>
          <View testID="fid:1277:22" style={styles.distance}><Text testID="fid:1277:24" style={styles.distanceText}>1.4 KM AWAY</Text><View testID="fid:1277:23" style={styles.distanceRule} /></View>
          <View testID="fid:1277:25" style={styles.faded} />
        </View>

        <View testID="fid:1277:8" style={styles.details}><Text testID="fid:1277:10" style={styles.detailsTitle}>Details</Text><Text testID="fid:1277:9" numberOfLines={4} style={styles.detailsText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eros magna, congue sed tortor non, feugiat congue Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eros magna, congue sed tortor non, feugiat congueLorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eros magna, congue sed tortor non, feugiat congue</Text></View>
        <View testID="fid:1277:30" style={styles.swipe}><View testID="fid:1277:31" style={styles.swipeFill} /></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff', alignItems: 'center', overflow: 'hidden' }, canvas: { height: 812, overflow: 'hidden', backgroundColor: '#fff' },
  background: { position: 'absolute', top: 372, left: 0, width: 376, height: 440 }, blueField: { position: 'absolute', left: 1, width: 375, height: 440, backgroundColor: colors.indigo, shadowColor: '#c3c9d2', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 40 }, whiteField: { position: 'absolute', top: 64, width: 377, height: 376, backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: .19, shadowRadius: 24 },
  header: { position: 'absolute', left: 25, top: 39, width: 206, height: 60 }, greeting: { flexDirection: 'row', gap: 5, height: 19 }, hi: { fontFamily: 'Roboto_400Regular', fontSize: 16, lineHeight: 18.75, color: colors.navy }, title: { marginTop: 13, fontFamily: 'Roboto_900Black', fontSize: 24, lineHeight: 28.13, color: colors.ink },
  menu: { position: 'absolute', left: 309, top: 48, height: 19, width: 28, justifyContent: 'space-between' }, menuLine: { height: 3, borderRadius: 2, backgroundColor: colors.menu },
  storyScroller: { position: 'absolute', top: 124, left: 25, width: 351, height: 88 }, stories: { gap: 9, paddingRight: 16 },
  profileCard: { position: 'absolute', left: 30, top: 244, width: 327, height: 89, borderRadius: 20, overflow: 'hidden', flexDirection: 'row', alignItems: 'center' }, profileFill: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.ink }, profileText: { marginLeft: 20, width: 214 }, profileTitleRow: { flexDirection: 'row', alignItems: 'center' }, profileTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, lineHeight: 26, color: '#fff', letterSpacing: .28 }, emoji: { fontFamily: 'Lato_600SemiBold', fontSize: 14, lineHeight: 26, color: '#fff', letterSpacing: .5 }, profileInfo: { fontFamily: 'Inter_500Medium', fontSize: 12, lineHeight: 23, color: '#b4b5ba', letterSpacing: .24 }, profileButton: { position: 'absolute', right: 20, top: 24, width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }, profileCircle: { ...StyleSheet.absoluteFillObject, borderRadius: 52, backgroundColor: colors.indigo }, arrow: { width: 16, height: 11, justifyContent: 'center' }, arrowLine: { width: 16, height: 2, borderRadius: 1, backgroundColor: '#fff' }, arrowHead: { position: 'absolute', right: 0, width: 8, height: 8, borderTopWidth: 2, borderRightWidth: 2, borderColor: '#fff', transform: [{ rotate: '45deg' }] },
  searchInfo: { position: 'absolute', left: 27, top: 397, height: 17, flexDirection: 'row', alignItems: 'center', gap: 9 }, searchText: { fontFamily: 'Montserrat_600SemiBold', fontSize: 14, lineHeight: 17.07, letterSpacing: .28, color: '#fff' },
  pin: { width: 10, height: 13, borderWidth: 2, borderRadius: 7, alignItems: 'center', paddingTop: 3, transform: [{ rotate: '0deg' }] }, pinDot: { width: 3, height: 3, borderRadius: 2 },
  eventArea: { position: 'absolute', left: 3, top: 469, width: 377, height: 334 }, eventContent: { position: 'absolute', left: 17, top: 0, width: 321, height: 139, flexDirection: 'row' }, cover: { width: 123, height: 139, borderRadius: 26.74, overflow: 'hidden', backgroundColor: '#d5b894' }, coverMountain: { position: 'absolute', bottom: -18, left: -20, width: 165, height: 94, borderRadius: 80, backgroundColor: '#68745e', transform: [{ rotate: '-22deg' }] }, coverSun: { position: 'absolute', right: 21, top: 22, width: 25, height: 25, borderRadius: 20, backgroundColor: '#f5dfb5' }, locationContent: { marginLeft: 28, width: 170, paddingTop: 20 }, locationTitle: { width: 170, fontFamily: 'Montserrat_500Medium', fontSize: 19, lineHeight: 24.7, letterSpacing: .38, color: '#3a3c6a' }, placeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 6 }, place: { fontFamily: 'Montserrat_500Medium', fontSize: 10, lineHeight: 12.19, letterSpacing: .2, color: colors.indigo }, locationButton: { marginTop: 17, width: 116, height: 31, borderRadius: 4.72, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' }, buttonFill: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.indigo }, buttonText: { fontFamily: 'Montserrat_600SemiBold', fontSize: 10, lineHeight: 12.19, letterSpacing: .2, color: '#fff' }, distance: { position: 'absolute', top: 5, left: 168, width: 169, height: 9, flexDirection: 'row', alignItems: 'center', gap: 8 }, distanceText: { fontFamily: 'Montserrat_700Bold', fontSize: 7, lineHeight: 8.53, letterSpacing: .53, color: colors.muted }, distanceRule: { width: 107, height: 2, borderRadius: 3.17, backgroundColor: colors.pale }, faded: { position: 'absolute', left: 0, top: 256, width: 377, height: 78, backgroundColor: '#fff', opacity: .93 },
  details: { position: 'absolute', top: 624, left: 25, width: 327, height: 101 }, detailsTitle: { fontFamily: 'Montserrat_600SemiBold', fontSize: 14, lineHeight: 17.07, letterSpacing: .28, color: '#16183b' }, detailsText: { marginTop: 11, width: 327, fontFamily: 'Montserrat_500Medium', fontSize: 11, lineHeight: 17.7, letterSpacing: .22, color: colors.body }, swipe: { position: 'absolute', top: 787, left: 135, width: 107, height: 4, borderRadius: 3.17, overflow: 'hidden' }, swipeFill: { flex: 1, backgroundColor: '#e4e6f2' },
});
