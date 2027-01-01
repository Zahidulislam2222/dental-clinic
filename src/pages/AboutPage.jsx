import media from '../data/media.json';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  GraduationCap,
  Award,
  Stethoscope,
  Eye,
  Target,
  Heart,
  CalendarDays,
  Quote,
  ArrowRight,
  ShieldCheck,
  Microscope,
  Gem,
  Brain,
  Layers,
  Palette,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/ui/PageTransition';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TiltCard from '../components/ui/TiltCard';
import MagneticButton from '../components/ui/MagneticButton';
import { useScrollReveal, useStaggerReveal } from '../hooks/useGsapAnimations';
import DentalBackground from '../components/ui/DentalBackground';
import RunningTooth from '../components/ui/RunningTooth';
import DentalDivider from '../components/ui/DentalDivider';
import { ToothBrushing, WigglingTooth } from '../components/ui/ToothAnimation';
import { GlassTooth, DarkSection } from '../components/ui/Dental3DObject';
import { ScrollParallax3D } from '../components/ui/ToothReveal';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

// A sample profile: subjects only. No institution and no title that a real person could hold.
const credentials = [
  { icon: GraduationCap, label: { en: 'Dental treatment', bn: 'দাঁতের চিকিৎসা' } },
  { icon: Award, label: { en: 'Further training in oral surgery', bn: 'ওরাল সার্জারিতে উচ্চতর প্রশিক্ষণ' } },
  { icon: Stethoscope, label: { en: 'Root canal treatment', bn: 'রুট ক্যানাল চিকিৎসা' } },
  { icon: Gem, label: { en: 'Crowns, bridges and dentures', bn: 'ক্রাউন, ব্রিজ ও ডেনচার' } },
  { icon: Layers, label: { en: 'Dental implants', bn: 'ডেন্টাল ইমপ্লান্ট' } },
  { icon: ShieldCheck, label: { en: 'Patient safety', bn: 'রোগীর নিরাপত্তা' } },
];

const timeline = [
  { year: '2012', en: 'Finished dental school', bn: 'ডেন্টাল কলেজের পড়া শেষ' },
  { year: '2015', en: 'Further training in oral surgery', bn: 'ওরাল সার্জারিতে উচ্চতর প্রশিক্ষণ' },
  { year: '2017', en: 'Opened the clinic', bn: 'ক্লিনিক চালু' },
  { year: '2019', en: 'Training in dental implants', bn: 'ডেন্টাল ইমপ্লান্টে প্রশিক্ষণ' },
  { year: '2021', en: 'Treatment plans and prices in writing', bn: 'লিখিত চিকিৎসা পরিকল্পনা ও মূল্য' },
  { year: '2023', en: '3D X-rays in the clinic', bn: 'ক্লিনিকেই 3D এক্স-রে' },
  { year: '2026', en: 'Website in English and Bangla', bn: 'বাংলা ও ইংরেজি ওয়েবসাইট' },
];

const trainingAreas = [
  { en: 'Dental implants', bn: 'ডেন্টাল ইমপ্লান্ট', icon: Layers },
  { en: 'Oral surgery', bn: 'ওরাল সার্জারি', icon: Stethoscope },
  { en: 'Root canal treatment', bn: 'রুট ক্যানাল চিকিৎসা', icon: Microscope },
  { en: 'Crowns and bridges', bn: 'ক্রাউন ও ব্রিজ', icon: Gem },
  { en: 'Braces', bn: 'ব্রেসেস', icon: Target },
  { en: 'Veneers', bn: 'ভিনিয়ার', icon: Palette },
  { en: 'Laser treatment', bn: 'লেজার চিকিৎসা', icon: Eye },
  { en: 'Patient safety', bn: 'রোগীর নিরাপত্তা', icon: ShieldCheck },
];

const missionVisionValues = [
  {
    icon: Eye,
    heading: { en: 'Vision', bn: 'দৃষ্টিভঙ্গি' },
    text: {
      en: 'Dental care that everybody can understand',
      bn: 'সবার কাছে সহজবোধ্য দাঁতের চিকিৎসা',
    },
  },
  {
    icon: Target,
    heading: { en: 'Mission', bn: 'লক্ষ্য' },
    text: {
      en: 'Explain first, then treat, in the language of the patient',
      bn: 'আগে বোঝানো, তারপর চিকিৎসা, রোগীর নিজের ভাষায়',
    },
  },
  {
    icon: Heart,
    heading: { en: 'Values', bn: 'মূল্যবোধ' },
    text: {
      en: 'Clear prices, careful work and time for questions',
      bn: 'স্পষ্ট মূল্য, যত্ন নিয়ে কাজ এবং প্রশ্নের জন্য সময়',
    },
  },
];

/* ------------------------------------------------------------------ */
/*  ANIMATION HELPERS                                                  */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

const DOCTOR_PHOTO = media.image40;
const CLINIC_PHOTO = media.image47;

const AboutPage = () => {
  const { t, _language } = useLanguage();
  const _heroRef = useScrollReveal({ y: 40, duration: 0.8 });
  const credentialsRef = useStaggerReveal({ stagger: 0.08, y: 40 });
  const certsRef = useStaggerReveal({ stagger: 0.08, y: 40 });
  const missionRef = useStaggerReveal({ stagger: 0.15, y: 50 });
  const ctaRef = useScrollReveal({ y: 50 });

  return (
    <PageTransition>
      <Helmet>
        <title>About Dr. Arman Hossain | Everyday Dental Surgery</title>
        <meta
          name="description"
          content="How a dental clinic's doctor page can look: training, timeline and values. The doctor on this page is sample content."
        />
        <meta property="og:title" content="About Dr. Arman Hossain | Everyday Dental Surgery" />
        <meta
          property="og:description"
          content="How a dental clinic's doctor page can look. The doctor on this page is sample content."
        />
      </Helmet>

      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden min-h-[60vh] flex items-center">
        <img
          src={media.image45}
          alt="About Dr. Arman Hossain"
          width={1600}
          height={900}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/80 to-navy/60" />

        <div className="container mx-auto px-4 relative z-10 py-28 md:py-36">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center"
          >
            {/* doctor photo */}
            <motion.div variants={fadeUp} custom={0} className="mb-8">
              <div className="w-44 h-44 md:w-56 md:h-56 rounded-full ring-4 ring-teal ring-offset-4 ring-offset-navy overflow-hidden">
                <img
                  src={DOCTOR_PHOTO}
                  alt="Dr. Arman Hossain"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* name */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-3"
            >
              {t({
                en: 'Dr. Arman Hossain (Rafi)',
                bn: 'ডা. আরমান হোসেন (রফি)',
              })}
            </motion.h1>

            {/* badge */}
            <motion.div variants={fadeUp} custom={2} className="mb-8">
              <Badge variant="gold">{t({ en: 'DENTAL SURGEON · SAMPLE PROFILE', bn: 'ডেন্টাল সার্জন · নমুনা প্রোফাইল' })}</Badge>
            </motion.div>

            {/* credentials */}
            <ul
              ref={credentialsRef}
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl w-full"
            >
              {credentials.map((cred, i) => {
                const Icon = cred.icon;
                return (
                  <li
                    key={i}
                    className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3 text-left"
                  >
                    <Icon size={20} className="text-teal shrink-0" />
                    <span className="text-sm md:text-base text-gray-200">{t(cred.label)}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ======================== PHILOSOPHY QUOTE ======================== */}
      <section className="py-16 md:py-24 bg-offwhite">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border-l-4 border-gold p-8 md:p-12 relative"
          >
            <Quote size={48} className="absolute top-6 right-6 text-gold/20" />
            <p className="font-heading text-lg md:text-xl text-navy leading-relaxed mb-4">
              {t({
                en: '"I say what I see, what I would do and what it costs. Then you decide."',
                bn: '"আমি কী দেখছি, কী করতে চাই আর কত খরচ হবে, সব আগে বলি। তারপর সিদ্ধান্ত আপনার।"',
              })}
            </p>
            <p className="text-gray text-sm font-medium">
              — {t({ en: 'Dr. Arman Hossain (Rafi)', bn: 'ডা. আরমান হোসেন (রফি)' })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Running tooth */}
      <RunningTooth direction="right" speed={12} size={50} className="bg-white" />

      {/* ======================== CAREER TIMELINE ======================== */}
      <section className="py-16 md:py-24 bg-white relative">
        <DentalBackground count={34} density="dense" />
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Career Timeline"
            titleBn="ক্যারিয়ার টাইমলাইন"
            subtitle="A sample. A clinic tells the story of its own doctor here."
            subtitleBn="নমুনা। ক্লিনিক এখানে নিজের ডাক্তারের কথা বলবে।"
          />

          <div className="relative max-w-4xl mx-auto">
            {/* vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal/20 -translate-x-1/2 hidden md:block" />
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-teal/20 md:hidden" />

            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex items-center mb-10 md:mb-12 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-teal border-4 border-white shadow -translate-x-1/2 z-10" />

                  {/* spacer for mobile */}
                  <div className="w-14 shrink-0 md:hidden" />

                  {/* card */}
                  <div
                    className={`flex-1 md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                    }`}
                  >
                    <div className="bg-offwhite rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <span className="inline-block bg-teal/10 text-teal font-heading font-bold text-sm px-3 py-1 rounded-full mb-2">
                        {item.year}
                      </span>
                      <p className="text-navy font-medium">{t({ en: item.en, bn: item.bn })}</p>
                    </div>
                  </div>

                  {/* invisible spacer for the other side on md+ */}
                  <div className="hidden md:block flex-1 md:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dental divider */}
      <DentalDivider speed={22} theme="light" className="bg-offwhite" />

      {/* ===================== CREDENTIALS GRID ========================= */}
      <section className="py-16 md:py-24 bg-offwhite relative">
        <DentalBackground count={32} density="dense" />
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Areas of Training"
            titleBn="প্রশিক্ষণের ক্ষেত্র"
            subtitle="What a doctor page can list"
            subtitleBn="ডাক্তারের পাতায় যা দেখানো যায়"
          />

          <div
            ref={certsRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto"
          >
            {trainingAreas.map((area) => {
              const Icon = area.icon;
              return (
                <TiltCard
                  key={area.en}
                  intensity={12}
                  className="bg-white rounded-2xl p-5 md:p-6 flex flex-col items-center text-center shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal/30 transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center mb-3">
                    <Icon size={28} className="text-teal" />
                  </div>
                  <span className="font-heading font-semibold text-navy text-sm md:text-base">
                    {t(area)}
                  </span>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================== MISSION / VISION / VALUES =================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Mission, Vision & Values"
            titleBn="লক্ষ্য, দৃষ্টিভঙ্গি ও মূল্যবোধ"
          />

          <div ref={missionRef} className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {missionVisionValues.map((item, i) => {
              const Icon = item.icon;
              return (
                <TiltCard
                  key={i}
                  intensity={10}
                  className="bg-offwhite rounded-2xl p-6 md:p-8 text-center border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-teal/10 transition-shadow"
                >
                  <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-5">
                    <Icon size={32} className="text-teal" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-navy mb-3">
                    {t(item.heading)}
                  </h3>
                  <p className="text-gray leading-relaxed">{t(item.text)}</p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Running tooth before CTA */}
      <RunningTooth direction="left" speed={11} size={45} className="bg-[#050d1a]" />

      {/* ============================== CTA ============================== */}
      <DarkSection className="py-20 md:py-28" gradient="teal">
        <div className="container mx-auto px-4 relative z-10">
          <div ref={ctaRef} className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
                {t({
                  en: 'Ready to meet the doctor?',
                  bn: 'ডাক্তারের সাথে দেখা করতে প্রস্তুত?',
                })}
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl">
                {t({
                  en: 'Go through the booking step by step. No data is sent.',
                  bn: 'বুকিংয়ের ধাপগুলো ঘুরে দেখুন। কোনো তথ্য পাঠানো হয় না।',
                })}
              </p>
              <MagneticButton to="/appointment" glow sparkle className="bg-teal text-white font-heading font-semibold rounded-xl px-8 py-4 text-lg shadow-2xl shadow-teal/20 hover:shadow-teal/40 hover:bg-teal-400 transition-all inline-flex items-center gap-2">
                {t({ en: 'Book Appointment', bn: 'অ্যাপয়েন্টমেন্ট বুক করুন' })}
              <ArrowRight size={20} />
            </MagneticButton>
            </div>
            <div className="flex justify-center">
              <ScrollParallax3D><GlassTooth size={240} /></ScrollParallax3D>
            </div>
          </div>
        </div>
      </DarkSection>
    </PageTransition>
  );
};

export default AboutPage;
