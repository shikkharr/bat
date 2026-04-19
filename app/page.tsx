import Hero from '@/components/Hero';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import ContactForm from '@/components/ContactForm';
import Batcomputer3D from '@/components/Batcomputer3D';


export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero />
      <TechStack />
      <Projects />
      <Batcomputer3D />
      <ContactForm />
    </div>
  );
}
