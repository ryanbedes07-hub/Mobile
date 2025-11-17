import React, { useEffect, useRef, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';

const Sidebar = ({ visible = false, onClose = () => {}, onSelect = () => {}, navigation }) => {
  const [showModal, setShowModal] = useState(visible);

  const PANEL_WIDTH = 280;

  const translateX = useRef(new Animated.Value(-PANEL_WIDTH)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // open: make modal visible then animate in
      setShowModal(true);
      Animated.parallel([
        Animated.timing(translateX, { toValue: 0, duration: 240, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 0.3, duration: 240, useNativeDriver: true }),
      ]).start();
    } else if (showModal) {
      // close: animate out then hide modal
      Animated.parallel([
        Animated.timing(translateX, { toValue: -PANEL_WIDTH, duration: 200, useNativeDriver: true }),
        Animated.timing(backdropOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(() => setShowModal(false));
    }
  }, [visible]);

  const handleSelect = (screen) => {
    // notify parent
    onSelect(screen);
    onClose();
    // optional navigation directly from the sidebar
    if (navigation && screen) {
      try {
        navigation.navigate(screen);
      } catch (e) {
        // ignore navigation errors; parent can handle routing
      }
    }
  };

  // Animated TouchableOpacity to allow animated opacity on backdrop
  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

  return (
    <Modal visible={showModal} transparent>
      <View style={styles.container}>
        <Animated.View style={[styles.panel, { transform: [{ translateX }], width: PANEL_WIDTH, height: '100%' }]}>
          <View style={{ flex: 1 }}>
            {/* close icon in top-right inside panel */}
            <TouchableOpacity style={styles.closeIcon} onPress={onClose} accessibilityLabel="Close menu">
              <Text style={styles.closeIconText}>✕</Text>
            </TouchableOpacity>

            <ScrollView contentContainerStyle={styles.content}>
              <TouchableOpacity style={styles.item} onPress={() => handleSelect('Dashboard')}>
                <Text style={styles.itemText}>Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.item} onPress={() => handleSelect('Sermon')}>
                <Text style={styles.itemText}>Sermon</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.item} onPress={() => handleSelect('Events')}>
                <Text style={styles.itemText}>Events</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.item} onPress={() => handleSelect('Announcements')}>
                <Text style={styles.itemText}>Announcements</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.item} onPress={() => handleSelect('RegisterEvents')}>
                <Text style={styles.itemText}>Register Events</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.item} onPress={() => handleSelect('ChurchLeaders')}>
                <Text style={styles.itemText}>Church Pastor & Leaders</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </Animated.View>

        {/* backdrop to close */}
        <AnimatedTouchable style={[styles.backdrop, { opacity: backdropOpacity }]} activeOpacity={1} onPress={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)'
  },
  panel: {
    height: '100%',
    width: 210,
    backgroundColor: '#ffffffff',
    // keep panel edge clean
    borderRightWidth: 0,
  },
  content: {
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  item: {
    paddingVertical: 22,
  },
  itemText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  closeBtn: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  closeText: {
    color: '#666',
    fontWeight: '700'
  }
  ,
  closeIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeIconText: {
    fontSize: 26,
    lineHeight: 26,
    color: '#000'
  }
});

export default Sidebar;
