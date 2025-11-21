import './App.css';
import logo from './assets/bobbinski logo 1.png';
import lotus from './assets/lotus.png';
import cooloff from './assets/cooloff.png';
import sherlockhat from './assets/sherlock.png';
import magnifyingglass from './assets/magnifyingglass.png';
import rewardsroulette from './assets/roulette.png';
import notepad from './assets/notepad.png';
import sleepingbobbinski from './assets/sleeping.png';

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <img src={logo} alt="Bobbinski" className="logo-main" />
        <div className="header-text">
          <h1>eat that frog!</h1>
          <p>a study companion</p>
        </div>
        <div className="header-icons-container">
          <img src={rewardsroulette} alt="Rewards" className="icon-roulette" />
          <img src={notepad} alt="Notepad" className="icon-notepad" />
        </div>
      </header>

      {/* Card 1: Let's Get Hopping */}
      <div className="card">
        <img src={lotus} alt="Lotus" className="asset-lotus" />
        
        {/* Content wrapper holds: Title + Buttons + Timer in a row */}
        <div className="card-content">
          <h2>LET'S GET HOPPING!</h2>
          
          <div className="card-buttons">
            <button className="btn-green">start</button>
            <button className="btn-grey">reset</button>
          </div>
          
          <div className="timer-screen">25:00</div>
        </div>
      </div>

      {/* Card 2: Time to Cool Off */}
      <div className="card">
        <img src={cooloff} alt="Cool off" className="asset-ice" />
        
        <div className="card-content">
          <h2>TIME TO COOL OFF</h2>
          
          <div className="card-buttons">
            <button className="btn-green">start</button>
            <button className="btn-grey">adjust</button>
          </div>
          
          <div className="timer-screen">5:00</div>
        </div>
      </div>

      {/* Card 3: Today's Stats */}
      <div className="card stats-card-layout">
        <div className="sherlock-wrapper">
          <img src={sherlockhat} alt="Hat" className="asset-hat" />
          <img src={magnifyingglass} alt="Glass" className="asset-glass" />
        </div>

        <div className="stats-content">
          <h2>TODAY'S STATS</h2>
          
          <div className="stats-row">
            <div className="stat-box">
              <span className="stat-label">elapsed time</span>
              <span className="stat-value">0:00</span>
            </div>
            <div className="stat-box">
              <span className="stat-label">% of completion</span>
              <span className="stat-value">0%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="footer">
        <img src={sleepingbobbinski} alt="Sleeping" className="footer-img" />
        <div className="footer-text">
          <p>wake bobbinski to</p>
          <p>activate powers !!</p>
          <button className="btn-wake">wake</button>
        </div>
      </div>
    </div>
  );
}

export default App;