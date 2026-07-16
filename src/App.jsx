import "./App.css";
import Header from "./components/Header";
import GameBoard from "./components/GameBoard";
import GameOver from "./components/GameOver";
import ScoreBoard from "./components/ScoreBoard";
import Controls from "./components/Controls";
import { useState, useEffect } from "react";

function App() {
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(60);
  const [shipPosition, setShipPosition] = useState(1);
  const [laserVisible, setLaserVisible] = useState(false);
  const [laserY, setLaserY] = useState(100);
  const [laserPosition, setLaserPosition] = useState(1);
  const [gameActive, setGameActive] = useState(true);

  const [enemies, setEnemies] = useState([
    { id: 1, lane: 0, top: 40 },
    { id: 2, lane: 1, top: 40 },
    { id: 3, lane: 2, top: 40 },
  ]);

  const moveLeft = () => {
    setShipPosition((prev) => Math.max(0, prev - 1));
  };

  const moveRight = () => {
    setShipPosition((prev) => Math.min(2, prev + 1));
  };

  const shoot = () => {
    if (laserVisible || !gameActive) return;

    setLaserVisible(true);
    setLaserY(100);
    setLaserPosition(shipPosition);
  };

  const restartGame = () => {
    setScore(0);
    setTime(60);
    setShipPosition(1);
    setLaserVisible(false);
    setLaserY(100);
    setLaserPosition(1);
    setEnemies([
      { id: 1, lane: 0, top: 40 },
      { id: 2, lane: 1, top: 40 },
      { id: 3, lane: 2, top: 40 },
    ]);
    setGameActive(true);
  };

  const exitGame = () => {
    window.location.href = "/";
  };

  // Move enemies
  useEffect(() => {
    if (!gameActive) return;

    const interval = setInterval(() => {
      setEnemies((prevEnemies) =>
        prevEnemies.map((enemy) => {
          const nextTop = enemy.top + 2;

          if (nextTop >= 100) {
            return {
              ...enemy,
              top: 0,
              lane: Math.floor(Math.random() * 3),
            };
          }

          return {
            ...enemy,
            top: nextTop,
          };
        })
      );
    }, 40);

    return () => clearInterval(interval);
  }, [gameActive]);

  // Move laser
  useEffect(() => {
    if (!laserVisible) return;

    const interval = setInterval(() => {
      setLaserY((prev) => {
        const next = prev - 4;

        if (next <= 0) {
          setLaserVisible(false);
          return 100;
        }

        return next;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [laserVisible]);

  // Collision detection
  useEffect(() => {
    if (!laserVisible) return;

    const hitEnemy = enemies.find((enemy) => {
      const enemyBottom = enemy.top + 20;

      return (
        enemy.lane === laserPosition &&
        laserY <= enemyBottom &&
        laserY >= enemy.top
      );
    });

    if (hitEnemy) {
      setScore((prev) => prev + 10);
      setLaserVisible(false);
      setLaserY(100);

      setEnemies((prevEnemies) =>
        prevEnemies.map((enemy) =>
          enemy.id === hitEnemy.id
            ? {
                ...enemy,
                top: 0,
                lane: Math.floor(Math.random() * 3),
              }
            : enemy
        )
      );
    }
  }, [laserY, laserVisible, laserPosition, enemies]);

  // Timer
  useEffect(() => {
    if (!gameActive) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameActive(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive]);

  return (
    <div className="app">
      <Header />

      <ScoreBoard score={score} time={time} />

      {gameActive ? (
        <>
          <GameBoard
            shipPosition={shipPosition}
            laserVisible={laserVisible}
            laserPosition={laserPosition}
            laserY={laserY}
            enemies={enemies}
          />

          <Controls
            moveLeft={moveLeft}
            moveRight={moveRight}
            shoot={shoot}
          />
        </>
      ) : (
        <GameOver
          score={score}
          playAgain={restartGame}
          exitGame={exitGame}
        />
      )}
    </div>
  );
}

export default App;