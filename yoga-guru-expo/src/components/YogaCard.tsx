import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';

interface YogaCardProps {
  asana: string;
  color: string;
  onTap?: () => void;
}

const YogaCard: React.FC<YogaCardProps> = ({ asana, color, onTap }) => {
  const CardContainer = onTap ? TouchableOpacity : View;

  return (
    <CardContainer 
      style={[styles.container, { backgroundColor: color }]} 
      onPress={onTap}
      activeOpacity={onTap ? 0.7 : 1}
    >
      <View style={styles.content}>
        <Image
          source={{ uri: `assets/poses/${asana.toLowerCase()}.png` }}
          style={styles.poseImage}
          resizeMode="contain"
        />
        <Text style={styles.asanaText}>{asana}</Text>
      </View>
    </CardContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 400,
    padding: 24,
    borderRadius: 12,
    marginVertical: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    borderWidth: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  poseImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  asanaText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
});

export default YogaCard;