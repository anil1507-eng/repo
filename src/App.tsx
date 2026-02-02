import { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles } from 'lucide-react';

function App() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!noButtonRef.current) return;

    const button = noButtonRef.current.getBoundingClientRect();
    const buttonCenterX = button.left + button.width / 2;
    const buttonCenterY = button.top + button.height / 2;

    const distanceX = e.clientX - buttonCenterX;
    const distanceY = e.clientY - buttonCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < 100) {
      const angle = Math.atan2(distanceY, distanceX);
      const moveX = -Math.cos(angle) * 100;
      const moveY = -Math.sin(angle) * 100;

      setNoButtonPos(prev => ({
        x: prev.x + moveX,
        y: prev.y + moveY
      }));
    }
  };

  const handleYesClick = () => {
    setShowConfetti(true);
    setTimeout(() => {
      alert("Yay! You just made me the happiest person alive! I promise to cherish every moment with you. Thank you for being my Valentine! 💕");
    }, 500);
  };

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-rose-200">
      <div className="floating-items">
        <img src="https://i.postimg.cc/85fN0F91/Screenshot-2026-02-02-161734-removebg-preview.png" alt="chocolate" className="float-item chocolate-img" style={{ top: '10%', left: '10%' }} />
        <img src="https://i.postimg.cc/PxY0D101/q-Mnd9umpl5UGe-TDag-Q26r-L52YS0Xk-It-HXMKwy7un-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="roses" className="float-item chocolate-img" style={{ bottom: '5%', right: '20%'  }} />
        <img src="https://i.postimg.cc/QxQ4qX6f/R-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="chocolate" className="float-item rose-img" style={{ bottom: '10%', left: '15%' }} />
        <img src="https://i.postimg.cc/wMZpc90g/kitkat1-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="kitkat" className="float-item rose-img" style={{ top: '70%', right: '5%' }} />
        <img src="https://i.postimg.cc/GpVxCN7F/pngtree-cute-teddy-bear-with-red-roses-for-valentines-day-png-image-11316669-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="chocolate" className="float-item chocolate-img" style={{ top: '50%', left: '3%' }} />
        <img src="https://i.postimg.cc/zv4fDsHz/download-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="girl" className="float-item rose-img" style={{ top: '5%', right: '15%' }} />
        <img src="https://i.postimg.cc/QxQ4qX6f/R-removebg-preview.png?auto=compress&cs=tinysrgb&w=300" alt="rose" className="float-item rose-img" style={{ top: '5%', left: '40%' }} />
        <img src="https://i.postimg.cc/C1rJz5xZ/teddy-bear-pictures-4ycwiz21n98oyhtv-removebg-preview.png" alt="rose" className="float-item rose-img" style={{ bottom: '40%', right: '5%' }} />
      </div>

      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <Heart
              key={i}
              className="confetti-heart"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 20 + 10}px`
              }}
              fill="currentColor"
            />
          ))}
        </div>
      )}

      <div className="proposal-card">
        <div className="card-bg-image"></div>
        <div className="card-bg-overlay"></div>

        <div className="sparkle-container">
          <Sparkles className="sparkle sparkle-1" />
          <Sparkles className="sparkle sparkle-2" />
        </div>

        <div className="card-content">
          <Heart className="main-heart" fill="currentColor" />

          <h1 className="proposal-text">
            Will you be my
            <span className="valentine-text">Valentine</span>
            ?
          </h1>

          <div className="buttons-container">
            <button
              onClick={handleYesClick}
              className="yes-button"
            >
              Yes! 💕
            </button>

            <button
              ref={noButtonRef}
              onMouseMove={handleMouseMove}
              className="no-button"
              style={{
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              No
            </button>
          </div>

          <p className="subtitle">
            (Hint: The "No" button is shy... but there's only one right answer 😊)
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: rotate(0deg) scale(0); }
          50% { opacity: 1; transform: rotate(180deg) scale(1); }
        }

        @keyframes confettiFall {
          0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }

        @keyframes slideIn {
          from { transform: translateY(-50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .floating-items {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .float-item {
          position: absolute;
          animation: float 3s ease-in-out infinite;
          opacity: 0.7;
        }

        .chocolate-img {
          width: clamp(60px, 8vw, 100px);
          height: auto;
          object-fit: contain;
        }

        .rose-img {
          width: clamp(70px, 9vw, 120px);
          height: auto;
          object-fit: contain;
        }

        .float-item:nth-child(2n) {
          animation-duration: 4s;
          animation-delay: 0.5s;
        }

        .float-item:nth-child(3n) {
          animation-duration: 3.5s;
          animation-delay: 1s;
        }

.proposal-card {
  position: relative;
  width: min(90%, 720px);   /* 👈 wider on desktop */
  padding: clamp(30px, 5vw, 60px);
  border-radius: 30px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  text-align: center;
  animation: slideIn 0.8s ease-out;
  z-index: 10;
  overflow: hidden; /* IMPORTANT for background image */
}

.card-bg-image {
  position: absolute;
  inset: 0;
  background-image: url("https://i.postimg.cc/RV3RPwMv/image.jpg");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center ;
  opacity: 50;
  z-index: 0.1;
}

.card-bg-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.75);
  z-index: 1;
}


        .sparkle-container {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .sparkle {
          position: absolute;
          color: #ff69b4;
          animation: sparkle 2s ease-in-out infinite;
        }

        .sparkle-1 {
          top: 10%;
          right: 10%;
          animation-delay: 0s;
        }

        .sparkle-2 {
          bottom: 10%;
          left: 10%;
          animation-delay: 1s;
        }

        .card-content {
          position: relative;
          z-index: 2;
        }

        .main-heart {
          width: clamp(50px, 10vw, 60px);
          height: clamp(50px, 10vw, 60px);
          color: #ff1493;
          margin: 0 auto 20px;
          animation: pulse 2s ease-in-out infinite;
        }

        .proposal-text {
          font-size: clamp(24px, 5vw, 36px);
          font-weight: bold;
          color: #333;
          margin-bottom: 30px;
          line-height: 1.4;
        }

        .valentine-text {
          display: block;
          font-size: clamp(32px, 6vw, 48px);
          background: linear-gradient(135deg, #ff1493, #ff69b4, #ff1493);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient 3s ease infinite;
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .buttons-container {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          min-height: 60px;
          align-items: center;
        }

        .yes-button {
          padding: 15px 40px;
          font-size: clamp(16px, 3vw, 20px);
          font-weight: bold;
          background: linear-gradient(135deg, #ff1493, #ff69b4);
          color: white;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 20px rgba(255, 20, 147, 0.4);
        }

        .yes-button:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 30px rgba(255, 20, 147, 0.6);
        }

        .yes-button:active {
          transform: scale(1.05);
        }

        .no-button {
          padding: 15px 40px;
          font-size: clamp(16px, 3vw, 20px);
          font-weight: bold;
          background: #e0e0e0;
          color: #666;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .no-button:hover {
          background: #d0d0d0;
        }

        .subtitle {
          font-size: clamp(12px, 2.5vw, 14px);
          color: #999;
          font-style: italic;
        }

        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1000;
        }

        .confetti-heart {
          position: absolute;
          color: #ff69b4;
          animation: confettiFall 3s linear forwards;
        }

        @media (max-width: 600px) {
          .proposal-card {
            padding: 30px 20px;
          }

          .buttons-container {
            gap: 15px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
