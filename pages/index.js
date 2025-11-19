
import Image from 'next/image'
import HeadMeta from '../components/HeadMeta'

export default function Home(){
  return (<>
    <HeadMeta />
    <main className="max-w-6xl mx-auto p-8">
      <header className="flex items-center justify-between py-6">
        <div className="text-2xl font-extrabold">Luxury Dental UI Kit Pro</div>
        <nav className="space-x-4">
          <a href="#features" className="text-slate-600">Features</a>
          <a href="#preview" className="text-slate-600">Preview</a>
          <a href="#buy" className="text-slate-600">Buy</a>
        </nav>
      </header>

      <section className="grid md:grid-cols-2 gap-8 items-center mt-8">
        <div>
          <h1 className="text-4xl font-extrabold">Premium React + Tailwind UI Kit for Dental & Medical Apps</h1>
          <p className="mt-4 text-slate-600">Neumorphic cards, gradient accents, and production-ready components. Fully documented and deploy-ready to Vercel.</p>
          <div className="mt-6 flex gap-4">
            <a href="#buy" className="inline-block bg-gradient-to-r from-cyan-500 to-teal-400 text-white px-6 py-3 rounded-full font-semibold">Buy Pro — $39</a>
            <a href="#preview" className="inline-block border border-slate-200 px-6 py-3 rounded-full text-slate-700">Live Demo</a>
          </div>
          <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700">
            <li>• 40+ reusable components</li>
            <li>• 6 ready-made screens</li>
            <li>• Next.js + Tailwind + TypeScript friendly</li>
            <li>• Commercial license & documentation</li>
          </ul>
        </div>
        <div className="flex gap-4 justify-center">
          <img src="/assets/previews/preview-welcome.png" alt="welcome" className="w-72 rounded-2xl shadow-2xl"/>
          <img src="/assets/previews/preview-treatment.png" alt="treatment" className="w-72 rounded-2xl shadow-2xl"/>
        </div>
      </section>

      <section id="features" className="mt-16">
        <h2 className="text-2xl font-bold">Features</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow">Components Library — Buttons, Inputs, Cards, Nav</div>
          <div className="p-6 bg-white rounded-2xl shadow">Full Screens — Booking, History, Profile</div>
          <div className="p-6 bg-white rounded-2xl shadow">Tailwind & Next.js Ready</div>
        </div>
      </section>

      <section id="preview" className="mt-16">
        <h2 className="text-2xl font-bold">Preview Gallery</h2>
        <div className="mt-6 flex gap-4 flex-wrap">
          <img src="/assets/previews/preview-booking.png" alt="booking" className="w-64 rounded-xl shadow"/>
          <img src="/assets/previews/preview-treatment.png" alt="treatment" className="w-64 rounded-xl shadow"/>
          <img src="/assets/previews/preview-welcome.png" alt="welcome" className="w-64 rounded-xl shadow"/>
        </div>
      </section>

      <section id="components" className="mt-16">
        <h2 className="text-2xl font-bold">Components</h2>
        <p className="mt-4 text-slate-700">All components are included as React components and are ready to be used in your projects. See documentation for import instructions.</p>
      </section>

      <section id="buy" className="mt-16">
        <h2 className="text-2xl font-bold">Purchase</h2>
        <div className="mt-4 p-6 bg-white rounded-2xl shadow flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">Pro — Full Source</div>
            <div className="text-slate-600">All components, screens, Figma assets guidance, documentation, commercial license</div>
          </div>
          <div><a href="#" className="bg-gradient-to-r from-cyan-500 to-teal-400 text-white px-5 py-3 rounded-full">Buy — $39</a></div>
        </div>
      </section>

      <section id="faq" className="mt-16">
        <h2 className="text-2xl font-bold">FAQ</h2>
        <div className="mt-4 space-y-3 text-slate-700">
          <div><strong>Does it include Figma?</strong> We provide PNGs and Figma reconstruction guidance. Contact for full .fig service.</div>
          <div><strong>Is this production-ready?</strong> Yes, React + Tailwind sources are included and documented.</div>
        </div>
      </section>

      <footer className="mt-20 py-8 text-center text-slate-600">
        © Luxury Dental UI Kit Pro — lux.monks@example.com
      </footer>
    </main>
  </>)
}
