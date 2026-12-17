import { useState } from 'react';
import Header from '../header/Header';
import Home from '../home/Home';
import About from '../about/About';
import Skill from '../skill/Skill';
import Projects from '../projects/Projects';
import Contact from '../contact/Contact';
import Footer from '../footer/Footer';
import Modal from '../modal/Modal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="App">
      <Header onOpenModal={() => setIsModalOpen(true)} />
      <Home onOpenModal={() => setIsModalOpen(true)} />
      <About />
      <Skill />
      <Projects />
      <Contact onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      {isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

export default App;
