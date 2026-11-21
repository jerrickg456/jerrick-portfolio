import { useCallback, useEffect, useMemo, useState } from 'react';
import ClickSpark from './rb/ClickSpark';
import Dock from './rb/Dock';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Home01Icon,
  UserIcon,
  Briefcase01Icon,
  TestTube01Icon,
  CodeIcon,
  Award01Icon,
  Certificate01Icon,
  Mail01Icon,
  ArrowLeft01Icon,
} from '@hugeicons/core-free-icons';
import Intro from './rooms/Intro';
import Transition from './rooms/Transition';
import Home from './rooms/Home';
import Profiles from './rooms/Profiles';
import Work from './rooms/Work';
import Experiments from './rooms/Experiments';
import Arsenal from './rooms/Arsenal';
import Milestones from './rooms/Milestones';
import Credentials from './rooms/Credentials';
import Contact from './rooms/Contact';

const ROOMS = {
  home: { label: 'Home', icon: Home01Icon, accent: '#e0976a', Comp: Home },
  profiles: { label: 'Profiles', icon: UserIcon, accent: '#ff5a36', Comp: Profiles },
  work: { label: 'Work', icon: Briefcase01Icon, accent: '#a855f7', Comp: Work },
  experiments: { label: 'Experiments', icon: TestTube01Icon, accent: '#2dd4bf', Comp: Experiments },
  arsenal: { label: 'Tech Arsenal', icon: CodeIcon, accent: '#f472b6', Comp: Arsenal },
  milestones: { label: 'Milestones', icon: Award01Icon, accent: '#f5c451', Comp: Milestones },
  credentials: { label: 'Credentials', icon: Certificate01Icon, accent: '#34d399', Comp: Credentials },
  contact: { label: 'Contact', icon: Mail01Icon, accent: '#60a5fa', Comp: Contact },
};

const readHash = () => {
  const h = window.location.hash.replace('#', '');
  return ROOMS[h] ? h : 'intro';
};

export default function App() {
  const [room, setRoom] = useState(readHash);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const onHash = () => setRoom(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = useCallback((id) => {
    if (id === 'intro') {
      history.pushState(null, '', window.location.pathname);
      setRoom('intro');
    } else {
      window.location.hash = id;
    }
  }, []);

  const enter = useCallback(() => {
    setTransitioning(true);
  }, []);

  const finishTransition = useCallback(() => {
    setTransitioning(false);
    go('home');
  }, [go]);

  const accent = ROOMS[room]?.accent ?? '#22d3ee';

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
    document.title =
      room === 'intro'
        ? 'Jerrick Austin Manuel G — AI/ML & Full-Stack Developer'
        : `${ROOMS[room].label} · Jerrick Austin Manuel G`;
  }, [room, accent]);

  const items = useMemo(
    () => [
      ...Object.entries(ROOMS).map(([id, r]) => ({
        label: r.label,
        icon: <HugeiconsIcon icon={r.icon} size={22} className={room === id ? 'dock-icon on' : 'dock-icon'} />,
        onClick: () => go(id),
      })),
      { label: 'Back to intro', icon: <HugeiconsIcon icon={ArrowLeft01Icon} size={22} className="dock-icon" />, onClick: () => go('intro') },
    ],
    [room, go]
  );

  const Room = ROOMS[room]?.Comp;

  return (
    <ClickSpark sparkColor={accent} sparkSize={10} sparkRadius={22} sparkCount={9} duration={450} shape="star" glow={0.6}>
      {room === 'intro' ? (
        <Intro onEnter={enter} />
      ) : (
        <>
          <div className="room-stage" key={room}>
            <Room go={go} />
          </div>
          <nav className="dock-wrap" aria-label="Rooms" style={{ '--accent': accent }}>
            <Dock
              items={items}
              baseItemSize={46}
              magnification={64}
              panelHeight={62}
              distance={160}
              showIndicators={false}
              showBadges={false}
              accentColor={accent}
            />
          </nav>
        </>
      )}
      {transitioning && <Transition onDone={finishTransition} />}
    </ClickSpark>
  );
}
