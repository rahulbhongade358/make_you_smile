import ProgressIndicator from './components/ProgressIndicator'
import WelcomeScreen from './components/WelcomeScreen'
import ApologyLetter from './components/ApologyLetter'
import FriendshipCorner from './components/FriendshipCorner'
import DeskBuddyShowcase from './components/DeskBuddyShowcase'
import InteractiveCat from './components/InteractiveCat'
import GiftBoxAnimation from './components/GiftBoxAnimation'
import FinalMessage from './components/FinalMessage'

export default function App() {
  return (
    <>
      <ProgressIndicator />
      <main>
        <WelcomeScreen />
        <ApologyLetter />
        <FriendshipCorner />
        <DeskBuddyShowcase />
        <InteractiveCat />
        <GiftBoxAnimation />
        <FinalMessage />
      </main>
    </>
  )
}
