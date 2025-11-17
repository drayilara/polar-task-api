import { Metadata } from 'next';
import { LandingContent } from './components/LandingContent';

export const metadata: Metadata = {
  title: "PolarTask - Task management for creative teams in Gmail",
  description: 'For small creative and service teams who manage client projects through email. Your client work is already in Gmail, your task tool should be too.',
};

export default function Home() {
  return <LandingContent />;
}
