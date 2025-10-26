import { Metadata } from 'next';
import { LandingContent } from './components/LandingContent';

export const metadata: Metadata = {
  title: "PolarTask - Your team's task hub right in Gmail",
  description: 'Manage tasks and projects right from your inbox — no tab switching, no chaos',
};

export default function Home() {
  return <LandingContent />;
}
