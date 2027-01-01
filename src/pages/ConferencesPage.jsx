import media from '../data/media.json';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Globe,
  Award,
  BookOpen,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  GraduationCap,
  Presentation,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import PageTransition from '../components/ui/PageTransition';
import SectionHeading from '../components/ui/SectionHeading';
import TiltCard from '../components/ui/TiltCard';
import MagneticButton from '../components/ui/MagneticButton';
import Badge from '../components/ui/Badge';
import { useScrollReveal, useStaggerReveal } from '../hooks/useGsapAnimations';
import { conferences, continuingEducation } from '../data/conferences';

/* ------------------------------------------------------------------ */
/*  BADGE COLORS                                                       */
/* ------------------------------------------------------------------ */

const badgeColors = {
  Implants: 'bg-teal/10 text-teal',
  Digital: 'bg-blue-500/10 text-blue-500',
  'Root canal': 'bg-gold/10 text-gold',
  Surgery: 'bg-red-500/10 text-red-500',
  Aesthetics: 'bg-pink-500/10 text-pink-500',
  Management: 'bg-orange-500/10 text-orange-500',
};

/* ------------------------------------------------------------------ */
/*  ANIMATION                                                          */
/* ------------------------------------------------------------------ */

const _fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

const ConferencesPage = () => {
  const { t } = useLanguage();
  const heroRef = useScrollReveal({ y: 40, duration: 0.8 });
  const ceRef = useStaggerReveal({ stagger: 0.08, y: 40 });
  const ctaRef = useScrollReveal({ y: 50 });

  return (
    <PageTransition>
      <Helmet>
        <title>{t({ en: 'Conferences & Training | Dr. Arman Hossain | Everyday Dental Surgery', bn: 'সম্মেলন ও প্রশিক্ষণ | ডা. আরমান হোসেন | এভরিডে ডেন্টাল সার্জারি' })}</title>
        <meta
          name="description"
          content={t({
            en: 'How a dental clinic can show the courses and conferences of its doctor. The entries on this page are samples.',
            bn: 'একটি ডেন্টাল ক্লিনিক তার ডাক্তারের কোর্স ও সম্মেলন যেভাবে দেখাতে পারে। এই পাতার তথ্য নমুনা।',
          })}
        />
      </Helmet>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden min-h-[60vh] flex items-center">
        <img
          src={media.image13}
          alt="Medical conference"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/50" />

        <div ref={heroRef} className="container mx-auto px-4 relative z-10 text-center py-28 md:py-36">
          <Badge variant="gold" className="mb-6">
            <Presentation size={16} />
            {t({ en: 'Continuing Education', bn: 'অবিরত শিক্ষা' })}
          </Badge>
          <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {t({ en: 'Conferences & Training', bn: 'সম্মেলন ও প্রশিক্ষণ' })}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            {t({
              en: 'How a clinic can show the courses, workshops and conferences its doctor attends. The entries on this page are samples.',
              bn: 'একজন ডাক্তার যেসব কোর্স, ওয়ার্কশপ ও সম্মেলনে যান, ক্লিনিক তা যেভাবে দেখাতে পারে। এই পাতার তথ্য নমুনা।',
            })}
          </p>
        </div>
      </section>

      {/* ── Conference Timeline ── */}
      <section className="py-16 md:py-24 bg-offwhite">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Conference & Workshop History"
            titleBn="সম্মেলন ও ওয়ার্কশপের ইতিহাস"
            subtitle="Sample entries. A clinic lists its own courses and talks here."
            subtitleBn="নমুনা তথ্য। ক্লিনিক এখানে নিজের কোর্স ও আলোচনার কথা লিখবে।"
          />

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-teal/20 md:-translate-x-1/2" />

            {conferences.map((conf, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex items-start mb-10 md:mb-14 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-teal border-4 border-offwhite shadow -translate-x-1/2 z-10 mt-6" />

                  {/* Spacer mobile */}
                  <div className="w-14 shrink-0 md:hidden" />

                  {/* Card */}
                  <div className={`flex-1 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal/20 transition-all">
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <span className="inline-block bg-teal/10 text-teal font-heading font-bold text-sm px-3 py-1 rounded-full">
                          {conf.year}
                        </span>
                        <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${badgeColors[conf.badge] || 'bg-gray-100 text-gray-600'}`}>
                          {t({ en: conf.badge, bn: conf.badgeBn })}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy mb-1">{t(conf.title)}</h3>
                      <p className="text-teal text-xs font-semibold mb-3">{t(conf.type)}</p>
                      <p className="text-gray text-sm leading-relaxed">{t(conf.desc)}</p>
                    </div>
                  </div>

                  {/* Spacer desktop */}
                  <div className="hidden md:block flex-1 md:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Continuing Education Hours ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Continuing Education"
            titleBn="অবিরত শিক্ষা"
            subtitle="The subjects a doctor keeps learning"
            subtitleBn="যে বিষয়গুলো একজন ডাক্তার নিয়মিত শেখেন"
          />

          <div ref={ceRef} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 max-w-5xl mx-auto">
            {continuingEducation.map((ce, i) => (
              <TiltCard
                key={i}
                intensity={10}
                className="bg-offwhite rounded-2xl p-5 md:p-6 text-center border border-gray-100 shadow-sm hover:shadow-lg hover:border-teal/20 transition-all"
              >
                <GraduationCap size={28} className="text-teal mx-auto mb-3" />
                <h4 className="font-heading font-semibold text-navy text-sm mb-1">{t(ce.title)}</h4>
                <p className="text-gray text-xs">{t(ce.desc)}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-16 md:py-24 text-white overflow-hidden">
        <img
          src={media.image45}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-teal/85" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div ref={ctaRef}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {t({ en: 'Questions About a Treatment?', bn: 'কোনো চিকিৎসা নিয়ে প্রশ্ন আছে?' })}
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              {t({
                en: 'The treatment pages say what is done, and the price list says what the usual treatments cost.',
                bn: 'চিকিৎসার পাতাগুলোতে লেখা আছে কী করা হয়, আর সাধারণ চিকিৎসাগুলোর খরচ আছে মূল্যতালিকায়।',
              })}
            </p>
            <MagneticButton
              to="/services"
              className="bg-white text-teal font-heading font-semibold rounded-xl px-8 py-4 text-lg shadow-lg hover:bg-gray-50 transition-colors inline-flex items-center gap-2"
            >
              {t({ en: 'See the Treatments', bn: 'চিকিৎসাগুলো দেখুন' })}
              <ArrowRight size={20} />
            </MagneticButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default ConferencesPage;
