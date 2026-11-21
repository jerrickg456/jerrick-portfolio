import Galaxy from '../rb/Galaxy';
import GlassIcons from '../rb/GlassIcons';
import ElectricBorder from '../rb/ElectricBorder';
import CountUp from '../rb/CountUp';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { TbRocket, TbPhoto } from 'react-icons/tb';
import { profile, stats, img } from '../data';

export default function Profiles({ go }) {
  const items = [
    { icon: <FaGithub className="brand-ico" />, color: 'graphite', label: 'GitHub', href: profile.github, target: '_blank' },
    { icon: <FaLinkedinIn className="brand-ico" />, color: 'linear-gradient(135deg, #0a8ad6, #0a66c2)', label: 'LinkedIn', href: profile.linkedin, target: '_blank' },
    { icon: <SiGmail className="brand-ico" />, color: 'red', label: 'Email', href: `mailto:${profile.email}` },
    { icon: <FaWhatsapp className="brand-ico" />, color: 'linear-gradient(135deg, #3ee07a, #1faa59)', label: 'WhatsApp', href: profile.whatsapp, target: '_blank' },
    { icon: <TbRocket className="brand-ico" />, color: 'teal', label: 'Projects', onClick: () => go('experiments') },
    { icon: <TbPhoto className="brand-ico" />, color: 'orange', label: 'Gallery', onClick: () => go('milestones') },
  ];

  return (
    <section className="room room--profiles">
      <div className="room__bg">
        <Galaxy hueShift={10} saturation={0.2} density={0.9} glowIntensity={0.25} starSpeed={0.2} rotationSpeed={0.02} twinkleIntensity={0.5} transparent />
      </div>

      <div className="profiles__grid room__inner">
        <div className="profiles__main">
          <span className="kicker">Find me everywhere</span>
          <h2 className="serif room__title">Profiles &amp; pulse</h2>
          <GlassIcons items={items} columns={3} size={84} gap={44} tilt={24} labels="below" />

          <div className="profiles__stats">
            {stats.map((s) => (
              <div key={s.label} className="pstat">
                <b>
                  <CountUp to={s.value} decimals={s.decimals} duration={2} />
                  {s.suffix}
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="profiles__photo">
          <ElectricBorder color="#ff6a3d" borderRadius={26} chaos={0.4} speed={0.8} thickness={1.5}>
            <div className="profiles__frame">
              <img src={img('me-mirror')} alt="Jerrick, monochrome mirror portrait" />
              <div className="profiles__caption">
                <b>IT undergrad · SMVEC</b>
                <span>Puducherry, India</span>
              </div>
            </div>
          </ElectricBorder>
          <button className="ring-btn" onClick={() => go('work')}>
            <span className="ring-btn__ring" aria-hidden="true" />
            <span className="ring-btn__label">SEE MY WORK</span>
          </button>
        </div>
      </div>
    </section>
  );
}
