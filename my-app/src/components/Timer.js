import {useState, useEffect} from "react";
import "./Timer.css";

const Timer = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }));

  const [isRunning, setIsRunning] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30); // время в секундах до остановки
  const initialTime = 30;

  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        // Обновляем время
        const newTime = new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setCurrentTime(newTime);

        // Уменьшаем оставшееся время
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]);

  // Форматирование времени для отображения
  const formatTime = (seconds) => {
    return `${seconds} сек`;
  };

  return (
    <div className="component-card timer-card">
      <h2 className="component-title">⏰ Таймер с автоостановкой</h2>

      {isRunning ? (
        <>
          <div className="timer-display">
            <span className="time-icon">🕐</span>
            <span className="time-value">{currentTime}</span>
          </div>

          <div className="timer-info">
            <p className="timer-status">⏳ Таймер работает</p>
            <p className="timer-remaining">
              Остановится через: <strong>{formatTime(timeLeft)}</strong>
            </p>
          </div>

          <div className="timer-progress">
            <div
              className="progress-bar"
              style={{
                width: `${(timeLeft / initialTime) * 100}%`,
                transition: 'width 1s linear'
              }}
            ></div>
          </div>
        </>
      ) : (
        <div className="timer-stopped">
          <span className="stopped-icon">⏹️</span>
          <p className="stopped-message">Таймер остановлен</p>
          <p className="stopped-time">Последнее время: {currentTime}</p>
        </div>
      )}
    </div>
  );
}

export default Timer;