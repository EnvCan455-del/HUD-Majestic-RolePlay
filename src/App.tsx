import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [healthPercent] = useState(85)
  const [staminaPercent] = useState(60)
  const [cashMoney] = useState(996)
  const [cardMoney] = useState(101042)
  const [currentTime, setCurrentTime] = useState(new Date())
  
  const questProgress = 0
  const questTarget = 1
  const isQuestCompleted = questProgress >= questTarget

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formattedTime = currentTime.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  })

  const formattedDate = currentTime.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })

  const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
  const dayOfWeek = days[currentTime.getDay()]

  return (
    <div className="hud-container">
      <div className="hud-right-panel">
        <div className="hud-logo">
          <img src="/logo.png" alt="Logo" className="logo-image" />
        </div>
        
        <div className="hud-server-badges">
          <div className="server-online-text">
            <span className="online-label">Online:</span>
            <span className="online-count">123</span>
          </div>
          <div className="server-badge server-name-badge">Server 1</div>
        </div>

        <div className="info-block">
          <div className="bonus-content">
            <div className="bonus-text">
              200 <div className="btc-icon">₿</div> БЕСПЛАТНО
            </div>
            <div className="bonus-status">
              <span style={{ opacity: 0.7 }}>Осталось:</span> Завершено!
            </div>
          </div>
        </div>

        <div className="quest-block">
          <div className="quest-header">
            <div className="quest-title">ПУТЬ НОВИЧКА</div>
            <div className="quest-subtitle">Нелегал с печатью</div>
          </div>
          <div className="quest-divider"></div>
          <div className="quest-content">
            <div className="quest-description">Получите паспорт в мэрии</div>
            <div className="quest-progress-container">
              <div className={`quest-checkbox ${isQuestCompleted ? 'completed' : ''}`}>
                {isQuestCompleted && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className="quest-progress">0/1</span>
            </div>
          </div>
        </div>

        <div className="hotkeys-block">
          <div className="hotkey-item">
            <span className="hotkey-key">G</span>
            <span className="hotkey-label">Взаимодействие</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">I</span>
            <span className="hotkey-label">Инвентарь</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">N</span>
            <span className="hotkey-label">Голосовой чат</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">F2</span>
            <span className="hotkey-label">Меню игрока</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">F3</span>
            <span className="hotkey-label">Навигатор</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">F6</span>
            <span className="hotkey-label">Скрыть подсказки</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">F7</span>
            <span className="hotkey-label">Перезагрузить войс</span>
          </div>
          <div className="hotkey-item">
            <span className="hotkey-key">`</span>
            <span className="hotkey-label">Курсор</span>
          </div>
        </div>
      </div>

      <div className="hud-bottom">
        <div className="minimap-placeholder"></div>

        <div className="info-panel">
          <div className="info-item">
            <span className="info-value">15.0</span>
            <img src="/icons/sun.svg" alt="Солнечно" className="weather-icon" />
            <span className="info-label">Солнечно</span>
          </div>
          <div className="info-item time-item">
            <span className="info-time">{formattedTime}</span>
            <span className="info-date">{formattedDate}</span>
          </div>
          <div className="info-item">
            <span className="info-label-single">{dayOfWeek}</span>
          </div>
          <div className="info-item location-item">
            <span className="info-location">Центральный район</span>
            <span className="info-sublocation">ул. Пушкина</span>
          </div>
          <div className="info-item money-item">
            <img src="/icons/money.svg" alt="Наличные" className="money-icon-svg" />
            <span className="money-value">${cashMoney.toLocaleString('en-US')}</span>
          </div>
          <div className="info-item money-item">
            <img src="/icons/card.svg" alt="Карта" className="money-icon-svg" />
            <span className="money-value">${cardMoney.toLocaleString('en-US')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
