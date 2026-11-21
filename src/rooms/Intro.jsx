import DecryptedText from '../rb/DecryptedText';
import LiquidEther from '../rb/LiquidEther';
import { img } from '../data';

export default function Intro({ onEnter }) {
  return (
    <main className="intro">
      <div className="intro__photo">
        <img src={img('me-hoodie')} alt="Jerrick at his laptop" />
        <span className="intro__tag">PUDUCHERRY · INDIA</span>
      </div>

      <div className="intro__side">
        <div className="intro__galaxy" aria-hidden="true">
          <LiquidEther
            colors={['#1d4ed8', '#22d3ee', '#7c3aed']}
            mouseForce={18}
            cursorSize={110}
            resolution={0.45}
            autoDemo
            autoSpeed={0.45}
            autoIntensity={2}
            maxDevicePixelRatio={1.25}
          />
        </div>
        <div className="intro__stars" aria-hidden="true" />
        <blockquote className="intro__quote">
          <p>
            <DecryptedText
              text="“Some people build for the trophy. I build for the 3 AM moment when the demo finally works.”"
              animateOn="view"
              sequential
              speed={18}
              revealDirection="start"
            />
          </p>
          <cite>— Jerrick</cite>
        </blockquote>

        <button className="intro__enter" onClick={onEnter}>
          <span>ENTER</span>
          <span>THE</span>
          <span className="intro__enter-box">ARCHIVE</span>
        </button>
      </div>
    </main>
  );
}
