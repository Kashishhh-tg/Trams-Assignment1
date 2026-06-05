import './styles/globals.css';

import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import SplitSection from './components/SplitSection';
import Services     from './components/Services';
import Testimonials from './components/Testimonials';
import Newsletter   from './components/Newsletter';
import Footer       from './components/Footer';

// ── Inline highlights used in section headings ──
function TomorrowHeadline() {
  return (
    <>
      <span style={{ textDecoration: 'underline', textDecorationColor: '#e5472b', textUnderlineOffset: '5px' }}>
        Tomorrow
      </span>{' '}
      should<br />
      be better{' '}
      <em style={{ color: '#e5472b', fontStyle: 'italic' }}>than today</em>
    </>
  );
}

function ProgressHeadline() {
  return (
    <>
      See how we can<br />
      help you{' '}
      <span style={{ borderBottom: '2.5px solid #e5472b', paddingBottom: '2px' }}>
        progress
      </span>
    </>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Tomorrow should be better than today */}
        <SplitSection
          imageUrl="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=640&q=80"
          imageAlt="Team collaborating around a table"
          imagePosition="right"
          headline={<TomorrowHeadline />}
          body="We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe."
          readMoreHref="#"
        />

        {/* 3. See how we can help you progress */}
        <SplitSection
          imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=640&q=80"
          imageAlt="Two colleagues working together on a laptop"
          imagePosition="left"
          headline={<ProgressHeadline />}
          body="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital, persons and social research."
          readMoreHref="#"
          bgColor="#fafaf8"
        />

        {/* 4. What we can offer you */}
        <Services />

        {/* 5. Customer testimonials */}
        <Testimonials />

        {/* 6. Newsletter */}
        <Newsletter />
      </main>

      {/* 7. Footer */}
      <Footer />
    </>
  );
}
