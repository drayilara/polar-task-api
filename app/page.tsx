import { Metadata } from 'next';
import { LandingContent } from './components/LandingContent';

export const metadata: Metadata = {
  title: 'PolarTask - Workspace for Gmail',
  description: 'Stay organized inside Gmail. Capture tasks from any email, triage faster, and keep your day moving with PolarTask.',
};

export default function Home() {
  return <LandingContent />;
}
