import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity, ScrollView } from 'react-native';
import SidebarContext from '../context/SidebarContext';

export default function Dashboard({ navigation }) {
  const [sideNavVisible, setSideNavVisible] = useState(false);
  const [activeView, setActiveView] = useState(null); // null = dashboard, 'Sermon' = sermon view

  const openSideNav = () => setSideNavVisible(true);
  const closeSideNav = () => setSideNavVisible(false);

  const handleSelectFromSidebar = (screen) => {
    // close sidebar and switch view inside dashboard
    closeSideNav();
    setActiveView(screen);
  };

  // Use global Sidebar from context instead of local state
  const sidebar = useContext(SidebarContext);

  useEffect(() => {
    // register handler to receive selections from the global sidebar
    sidebar.registerOnSelect(handleSelectFromSidebar);
    return () => sidebar.unregisterOnSelect();
  }, []);

  const renderDashboardContent = () => (
    <>
      <Text style={styles.welcomeText}>Welcome to Joyful Church</Text>
      <Image source={require('../../assets/dashboard1.png')} style={styles.dashboardImg} />
      <Text style={styles.descText}>
        Joyful Church is a celebration of life, faith, and community, offering a welcoming atmosphere filled with love, laughter, and genuine joy, filled with music and uplifting hearts.
      </Text>
      <Image source={require('../../assets/dashboard2.png')} style={styles.dashboardImg} />
      <Text style={styles.descText}>
        Joyful Church fosters a caring community through small groups, outreach programs, and family-centered events, fostering strong connections beyond Sunday.
      </Text>
    </>
  );

  const renderSermon = () => (
    <>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Church Pastor's sermon</Text>
      </View>
      <Image source={require('../../assets/sermon.png')} style={styles.sermonImage} />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sermon Title: The Strength of Joy</Text>
        <Text style={styles.cardSubtitle}>
          Scripture: Nehemiah 8:10 — “Do not grieve, for the joy of the Lord is your strength.”
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.pointTitle}>Point 1: Joy is Not the Absence of Trouble</Text>
        <Text style={styles.pointText}>
          Some people think joy means you’re always smiling, never struggling, and that everything is always perfect. But real joy doesn’t deny pain — it overcomes it. Joy from God can exist even in grief, hardship, or uncertainty.
        </Text>
        <Text style={styles.pointTextItalic}>
          Paul wrote from prison, “Rejoice in the Lord always. I will say it again: Rejoice!” (Philippians 4:4). Why? Because joy isn’t tied to where you are — it’s tied to who you’re with.
        </Text>

        <Text style={styles.pointTitle}>Point 2: Joy is a Choice and a Discipline</Text>
        <Text style={styles.pointText}>
          Joy doesn’t just fall on us. It’s something we choose. Every day. We choose to focus on God’s promises rather than our problems. We choose gratitude over grumbling. We choose praise over panic.
        </Text>

        <Text style={styles.pointTitle}>Point 3: Joy Strengthens Us to Keep Going</Text>
        <Text style={styles.pointText}>
          Why does the enemy want to steal your joy? Because he knows joy makes you strong. When you have joy, you worship through the storm. When you have joy, you love people even when it’s hard. When you have joy, you don’t give up — you rise up.
        </Text>

        <Text style={styles.pointText}>
          Nehemiah encouraged the people not to weep but to celebrate, because God's presence was with them. That same joy can lift you today.
        </Text>

        <Text style={styles.conclusionTitle}>Conclusion</Text>
        <Text style={styles.pointText}>
          Church, don’t let anything steal your joy — not stress, not fear, not even failure. The joy of the Lord is not a moment, it’s a mindset. It’s not temporary — it’s eternal. Let’s be people who live with the joy of salvation, the joy of purpose, and the joy of knowing our God is good — all the time.
        </Text>

        <Text style={styles.finalBlessing}>
          So today, as we leave this place, let’s carry that joy into our homes, our workplaces, and our communities. Let Joyful Church be known not just by name, but by the spirit we carry.
        </Text>

        <Text style={styles.finalLine}>And remember: The joy of the Lord is your strength!</Text>

        <Text style={styles.godBless}>GOD BLESS EVERYONE.</Text>
      </View>
    </>
  );

  return (
    <ImageBackground
      source={require('../../assets/Background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Cross icon top-right to open sidebar */}
      <TouchableOpacity style={styles.crossButton} onPress={() => sidebar.openSidebar()} accessibilityLabel="Open menu" hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Image source={require('../../assets/cross.png')} style={styles.crossIcon} />
      </TouchableOpacity>
      {/* Menu Button */}
      <View style={styles.menuContainer}>
        <TouchableOpacity onPress={() => sidebar.openSidebar()}>
          <Image source={require('../../assets/menu.png')} style={styles.menuIcon} />
        </TouchableOpacity>
      </View>

      {/* Main Content (always visible or replaced by selected view) */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {activeView === 'Sermon' ? renderSermon() : renderDashboardContent()}
      </ScrollView>

      {/* Global Sidebar is mounted in App.js; Dashboard triggers it via context */}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  menuContainer: {
    position: 'absolute',
    top: 40,
    left: 25,
    zIndex: 10,
  },
  menuIcon: {
    width: 50,
    height: 50,
    color: '#ffffffff',
  },
  contentContainer: {
    paddingTop: 100,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: '700',
    color: '#000000ff',
    marginBottom: 18,
    textAlign: 'center',
    fontFamily: 'Shrikhand',
  },
  dashboardImg: {
    width: 300,
    height: 200,
    marginBottom: 12,
    marginTop: 8,
  },
  descText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 8,
  },

  /* Sermon styles */
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  header: {
    alignSelf: 'flex-start',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    color: '#167549',
    fontFamily: 'Shrikhand',
  },
  crossIcon: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
    marginLeft: 8,
  },
  crossButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 20,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sermonImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
    borderRadius: 12,
    marginBottom: 18,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#222',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },
  pointTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 6,
    color: '#222',
  },
  pointText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 8,
  },
  pointTextItalic: {
    fontSize: 14,
    color: '#333',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  conclusionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 6,
  },
  finalBlessing: {
    fontSize: 14,
    color: '#333',
    marginTop: 8,
    marginBottom: 6,
  },
  finalLine: {
    fontSize: 14,
    color: '#000',
    fontWeight: '700',
    marginTop: 6,
  },
  godBless: {
    fontSize: 16,
    color: '#167549',
    fontWeight: '800',
    marginTop: 12,
    textAlign: 'center',
  },
});