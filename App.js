
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableWithoutFeedback,
  Image
} from 'react-native';

import Bird from './src/components/Bird';
import Obstacle from './src/components/Obstacle';

export default function App() {
  const screenWidth = Dimensions.get("screen").width;
  const screenHeight = Dimensions.get("screen").height;

  const birdLeft = screenWidth / 2;

  const [birdBottom, setBirdBottom] = useState(screenHeight / 2);

  const [obstaclesLeft, setObstaclesLeft] = useState(screenWidth);
  const [obstaclesLeftTwo, setObstaclesLeftTwo] = useState(
    screenWidth + screenWidth / 2 + 30
  );

  const [obstaclesNegHeight, setObstaclesNegHeight] = useState(0);
  const [obstaclesNegHeightTwo, setObstaclesNegHeightTwo] = useState(0);

  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const gravity = 3;
  const obstacleWidth = 60;
  const obstacleHeight = 300;
  const gap = 200;

  // Bird falling
  useEffect(() => {
    if (isGameOver) return;

    if (birdBottom > 0) {
      const gameTimerId = setInterval(() => {
        setBirdBottom(prev => prev - gravity);
      }, 30);

      return () => clearInterval(gameTimerId);
    } else {
      gameOver();
    }
  }, [birdBottom, isGameOver]);

  // First obstacle
  useEffect(() => {
    if (isGameOver) return;

    if (obstaclesLeft > -60) {
      const obstaclesTimerId = setInterval(() => {
        setObstaclesLeft(prev => prev - 5);
      }, 30);

      return () => clearInterval(obstaclesTimerId);
    } else {
      setScore(prev => prev + 1);
      setObstaclesLeft(screenWidth);
      setObstaclesNegHeight(-Math.random() * 100);
    }
  }, [obstaclesLeft, isGameOver]);

  // Second obstacle
  useEffect(() => {
    if (isGameOver) return;

    if (obstaclesLeftTwo > -60) {
      const obstaclesTimerIdTwo = setInterval(() => {
        setObstaclesLeftTwo(prev => prev - 5);
      }, 30);

      return () => clearInterval(obstaclesTimerIdTwo);
    } else {
      setScore(prev => prev + 1);
      setObstaclesLeftTwo(screenWidth);
      setObstaclesNegHeightTwo(-Math.random() * 100);
    }
  }, [obstaclesLeftTwo, isGameOver]);

  // Jump behaviour
  const jump = () => {
    if (!isGameOver && birdBottom < screenHeight) {
      setBirdBottom(prev => prev + 50);
    }
  };

  // Game over function
  const gameOver = () => {
    setIsGameOver(true);
  };

  // Check collisions
  useEffect(() => {
    if (isGameOver) return;

    if (
      (
        (
          birdBottom < obstaclesNegHeight + obstacleHeight + 30 ||
          birdBottom > obstaclesNegHeight + obstacleHeight + gap - 30
        ) &&
        obstaclesLeft > screenWidth / 2 - 30 &&
        obstaclesLeft < screenWidth / 2 + 30
      ) ||
      (
        (
          birdBottom < obstaclesNegHeightTwo + obstacleHeight + 30 ||
          birdBottom > obstaclesNegHeightTwo + obstacleHeight + gap - 30
        ) &&
        obstaclesLeftTwo > screenWidth / 2 - 30 &&
        obstaclesLeftTwo < screenWidth / 2 + 30
      )
    ) {
      gameOver();
    }
  }, [
    birdBottom,
    obstaclesLeft,
    obstaclesLeftTwo,
    obstaclesNegHeight,
    obstaclesNegHeightTwo,
    isGameOver
  ]);

  return (
    <TouchableWithoutFeedback onPress={jump}>
      <View style={styles.container}>

        <Image
          source={require('./assets/background.png')}
          style={styles.backgroundImage}
        />

        <Text style={styles.score}>
          Score: {score}
        </Text>

        <Bird
          birdBottom={birdBottom}
          birdLeft={birdLeft}
        />

        <Obstacle
          color={'green'}
          obstacleWidth={obstacleWidth}
          obstacleHeight={obstacleHeight}
          randomBottom={obstaclesNegHeight}
          gap={gap}
          obstaclesLeft={obstaclesLeft}
        />

        <Obstacle
          color={'yellow'}
          obstacleWidth={obstacleWidth}
          obstacleHeight={obstacleHeight}
          randomBottom={obstaclesNegHeightTwo}
          gap={gap}
          obstaclesLeft={obstaclesLeftTwo}
        />

        {isGameOver && (
          <Text style={styles.gameOver}>
            GAME OVER
          </Text>
        )}

      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  score: {
    fontSize: 32,
    top: 50,
    position: 'absolute',
    zIndex: 1,
    color: 'white'
  },

  gameOver: {
    position: 'absolute',
    fontSize: 40,
    fontWeight: 'bold',
    color: 'red',
    zIndex: 2
  },

  backgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  }
});
