import Header from "./components/Header";
import TeachingSection from "./components/TeachingSection";
import DifferencesSection from "./components/DifferencesSection";
import { Fragment, useState } from "react";
import IntroSection from "./components/IntroSection";
import TabsSection from "./components/TabsSection";
import FeedbackSection from './components/FeedbackSection'

export default function App() {
  const [tab, setTab] = useState('feedback')

  return (
    <>
      <Fragment />
      <Header/>
      <main>
        <IntroSection />
        <TabsSection active={tab} onChange={(current) => setTab()}/>

        {tab === 'main' && (
        <>
        <TeachingSection />
        <DifferencesSection />
        </>
        )}

        {tab === 'feedback' && <FeedbackSection />}
       </main>
    </>
  );
}