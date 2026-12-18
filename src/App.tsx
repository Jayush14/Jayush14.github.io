import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PageLayout } from './components/layout/PageLayout';
import { Hero } from './sections/Hero';
import { Stats } from './sections/Stats';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Philosophy } from './sections/Philosophy';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Philosophy />
      <Education />
      {/* <BeyondCode /> */}
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Future routes for project detail pages, resume page, etc. */}
          {/* <Route path="/projects/:slug" element={<ProjectDetail />} /> */}
          {/* <Route path="/resume" element={<Resume />} /> */}
        </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;