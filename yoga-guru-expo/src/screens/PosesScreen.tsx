import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import Swiper from 'react-native-swiper';
import { StackNavigationProp } from '@react-navigation/stack';

import YogaCard from '../components/YogaCard';

interface PosesScreenProps {
  navigation: StackNavigationProp<any, 'Poses'>;
  route: {
    params: {
      title: string;
      asanas: string[];
      color: string;
    };
  };
}

const { width } = Dimensions.get('window');

const PosesScreen: React.FC<PosesScreenProps> = ({ navigation, route }) => {
  const { title, asanas, color } = route.params;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePoseSelect = (asanaName: string) => {
    navigation.navigate('Inference', {
      title: asanaName,
      model: "posenet_mv1_075_float_from_checkpoints.tflite",
      customModel: asanaName,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* Swiper */}
      <View style={styles.swiperContainer}>
        <Swiper
          showsButtons={false}
          loop={false}
          showsPagination={true}
          paginationStyle={styles.pagination}
          dotStyle={styles.dot}
          activeDotStyle={styles.activeDot}
          onIndexChanged={(index) => setCurrentIndex(index)}
          index={currentIndex}
          containerStyle={styles.swiperWrapper}
        >
          {asanas.map((asana, index) => (
            <View key={index} style={styles.slide}>
              <YogaCard
                asana={asana}
                color={color}
                onTap={() => handlePoseSelect(asana)}
              />
            </View>
          ))}
        </Swiper>
      </View>

      {/* Pagination Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {currentIndex + 1} of {asanas.length}
        </Text>
        <Text style={styles.tapInstruction}>
          Tap a pose to start inference
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  swiperContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  swiperWrapper: {
    paddingVertical: 0,
  },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 500,
  },
  pagination: {
    bottom: -10,
  },
  dot: {
    backgroundColor: '#555555',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  activeDot: {
    backgroundColor: '#ffffff',
    width: 12,
    height: 12,
    borderRadius: 6,
    margin: 3,
  },
  infoContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  tapInstruction: {
    color: '#888888',
    fontSize: 14,
  },
});

export default PosesScreen;