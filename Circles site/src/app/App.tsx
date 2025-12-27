import { Logo } from './components/Logo';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1B1B1B] text-[#E9E7E2]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6 bg-[#1B1B1B]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo variant="mint" size="sm" />
            <span className="font-['Pitch_Sans',sans-serif] text-[14px] uppercase tracking-[0.5px]">Circles</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#about" 
              className="font-['Pitch_Sans',sans-serif] text-[12px] uppercase tracking-[0.5px] text-[#E9E7E2]/70 hover:text-[#7EDAB5] transition-colors"
            >
              About
            </a>
            <a 
              href="#beta" 
              className="font-['Pitch_Sans',sans-serif] text-[12px] uppercase tracking-[0.5px] text-[#E9E7E2]/70 hover:text-[#7EDAB5] transition-colors"
            >
              App
            </a>
            <a 
              href="#updates" 
              className="font-['Pitch_Sans',sans-serif] text-[12px] uppercase tracking-[0.5px] text-[#E9E7E2]/70 hover:text-[#7EDAB5] transition-colors"
            >
              Updates
            </a>
            <a 
              href="mailto:hello@circles.app" 
              className="font-['Pitch_Sans',sans-serif] text-[12px] uppercase tracking-[0.5px] text-[#E9E7E2]/70 hover:text-[#7EDAB5] transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero / Explainer Section */}
      <section id="about" className="flex items-center justify-center px-8 pt-40 pb-32">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-16">
            <Logo variant="mint" size="lg" />
          </div>
          
          <h1 className="font-['Pitch_Sans',sans-serif] text-[48px] md:text-[72px] lg:text-[96px] leading-[1.1] uppercase tracking-[1px] text-center mb-12">
            Share songs<br />with friends
          </h1>
          
          <div className="max-w-2xl mx-auto space-y-8 text-center">
            <p className="font-['Elza',sans-serif] text-[20px] md:text-[24px] leading-[1.4] text-[#E9E7E2]/90">
              Circles is a music-only social app. Post individual songs to a chronological feed. 
              Discover through people you trust, not algorithms.
            </p>
            
            <p className="font-['Elza',sans-serif] text-[18px] md:text-[20px] leading-[1.5] text-[#E9E7E2]/70">
              Listen to previews in-app. Full songs open in your streaming platform—Apple Music, Spotify, 
              or whatever you use. This is intentional.
            </p>
          </div>

          <div className="mt-16 flex justify-center">
            <div className="h-[1px] w-24 bg-[#7EDAB5]/30" />
          </div>
        </div>
      </section>

      {/* Get the App Section */}
      <section id="beta" className="flex items-center justify-center px-8 py-32 bg-[#0D0D0D]">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block mb-6 px-6 py-2 border border-[#7EDAB5]/40 rounded-full">
            <span className="font-['Pitch_Sans',sans-serif] text-[13px] uppercase tracking-[1px] text-[#7EDAB5]">
              Beta
            </span>
          </div>
          
          <h2 className="font-['Pitch_Sans',sans-serif] text-[40px] md:text-[56px] leading-[1.15] uppercase tracking-[0.5px] mb-8">
            Get the app
          </h2>
          
          <p className="font-['Elza',sans-serif] text-[18px] md:text-[20px] leading-[1.6] text-[#E9E7E2]/80 mb-12 max-w-xl mx-auto">
            Circles is currently in beta. Access is rolling out gradually. 
            Join the TestFlight to be part of early development.
          </p>
          
          <a 
            href="#testflight" 
            className="inline-flex items-center justify-center px-12 py-4 bg-[#7EDAB5] text-[#1B1B1B] font-['Pitch_Sans',sans-serif] text-[15px] uppercase tracking-[0.5px] rounded-full transition-all hover:bg-[#7EDAB5]/90 hover:scale-[1.02]"
          >
            Join Beta on TestFlight
          </a>
          
          <p className="font-['Elza',sans-serif] text-[14px] text-[#E9E7E2]/50 mt-8">
            iOS only for now. Android coming soon.
          </p>
        </div>
      </section>

      {/* Release Notes Section */}
      <section id="updates" className="px-8 py-32">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-['Pitch_Sans',sans-serif] text-[32px] md:text-[40px] uppercase tracking-[0.5px] mb-16">
            Release Notes
          </h2>
          
          <div className="space-y-16">
            {/* Note 1 */}
            <div className="border-l-2 border-[#7EDAB5]/30 pl-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-['Pitch_Sans',sans-serif] text-[13px] uppercase tracking-[1px] text-[#7EDAB5]">
                  Dec 2024
                </span>
                <span className="font-['Pitch_Sans',sans-serif] text-[11px] uppercase tracking-[1px] text-[#E9E7E2]/40">
                  v0.3.0
                </span>
              </div>
              <h3 className="font-['Elza',sans-serif] text-[20px] mb-3">
                Spotify Integration
              </h3>
              <p className="font-['Elza',sans-serif] text-[16px] leading-[1.6] text-[#E9E7E2]/70">
                Full Spotify support is here. If you use Spotify, songs now open directly in your app. 
                Still refining the handoff, but it works.
              </p>
            </div>

            {/* Note 2 */}
            <div className="border-l-2 border-[#7EDAB5]/30 pl-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-['Pitch_Sans',sans-serif] text-[13px] uppercase tracking-[1px] text-[#7EDAB5]">
                  Nov 2024
                </span>
                <span className="font-['Pitch_Sans',sans-serif] text-[11px] uppercase tracking-[1px] text-[#E9E7E2]/40">
                  v0.2.5
                </span>
              </div>
              <h3 className="font-['Elza',sans-serif] text-[20px] mb-3">
                Profile Improvements
              </h3>
              <p className="font-['Elza',sans-serif] text-[16px] leading-[1.6] text-[#E9E7E2]/70">
                Your profile now shows saved songs alongside what you've shared. 
                Feels more like a musical identity. This is what we wanted from the start.
              </p>
            </div>

            {/* Note 3 */}
            <div className="border-l-2 border-[#7EDAB5]/30 pl-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-['Pitch_Sans',sans-serif] text-[13px] uppercase tracking-[1px] text-[#7EDAB5]">
                  Oct 2024
                </span>
                <span className="font-['Pitch_Sans',sans-serif] text-[11px] uppercase tracking-[1px] text-[#E9E7E2]/40">
                  v0.2.0
                </span>
              </div>
              <h3 className="font-['Elza',sans-serif] text-[20px] mb-3">
                Feed Refinements
              </h3>
              <p className="font-['Elza',sans-serif] text-[16px] leading-[1.6] text-[#E9E7E2]/70">
                Made the feed strictly chronological. No sorting, no recommendations, no "you might like." 
                Just your friends, in order. Simple.
              </p>
            </div>

            {/* Note 4 */}
            <div className="border-l-2 border-[#7EDAB5]/30 pl-8">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-['Pitch_Sans',sans-serif] text-[13px] uppercase tracking-[1px] text-[#7EDAB5]">
                  Sep 2024
                </span>
                <span className="font-['Pitch_Sans',sans-serif] text-[11px] uppercase tracking-[1px] text-[#E9E7E2]/40">
                  v0.1.0
                </span>
              </div>
              <h3 className="font-['Elza',sans-serif] text-[20px] mb-3">
                Beta Launch
              </h3>
              <p className="font-['Elza',sans-serif] text-[16px] leading-[1.6] text-[#E9E7E2]/70">
                First version out to a small group. Core features working: post songs, see friends' posts, 
                preview in-app, open in Apple Music. Everything else can wait.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E9E7E2]/10 px-8 py-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Logo variant="white" size="sm" />
            <span className="font-['Pitch_Sans',sans-serif] text-[12px] uppercase tracking-[0.5px] text-[#E9E7E2]/60">
              Circles
            </span>
          </div>
          
          <div className="font-['Elza',sans-serif] text-[13px] text-[#E9E7E2]/40">
            Built for sharing music with friends
          </div>
        </div>
      </footer>
    </div>
  );
}