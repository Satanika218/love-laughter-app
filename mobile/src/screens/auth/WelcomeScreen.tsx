import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';
import Button from '@components/common/Button';

const WelcomeScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.heart} />
      </View>
      <Text style={styles.title}>
        Love <Text style={styles.titleAccent}>Laughter</Text>
      </Text>
      <Text style={styles.tagline}>Where humor connects hearts</Text>
      <Button label="Get Started" onPress={() => {}} style={styles.button} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.midnight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.stageWhite,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24
  },
  heart: {
    width: 70,
    height: 70,
    backgroundColor: colors.laughRed,
    borderRadius: 35,
    transform: [{ rotate: '45deg' }]
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes['3xl'],
    color: colors.stageWhite
  },
  titleAccent: {
    color: colors.laughRed
  },
  tagline: {
    marginTop: 8,
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.md,
    color: colors.gray[100],
    textAlign: 'center'
  },
  button: {
    marginTop: 32,
    alignSelf: 'stretch'
  }
});

export default WelcomeScreen;

