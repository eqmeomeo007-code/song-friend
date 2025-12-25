import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {

  return (
    <>

  <div className="min-h-screen bg-brown-100 font-poppins text-brown-600 p-10">
      
      <section className="bg-white border border-brown-300 rounded-xl p-8 max-w-6xl mx-auto">
        <h1 className="text-h2 mb-8">Base Style</h1>

        {/* COLORS */}
        <div className="mb-12">
          <h2 className="text-h3 mb-4">Colors</h2>

          <div className="grid grid-cols-7 gap-4">
            {[
              ["Brown 600", "bg-brown-600"],
              ["Brown 500", "bg-brown-500"],
              ["Brown 400", "bg-brown-400"],
              ["Brown 300", "bg-brown-300"],
              ["Brown 200", "bg-brown-200"],
              ["Brown 100", "bg-brown-100"],
              ["White", "bg-white border"],
            ].map(([name, cls]) => (
              <div key={name}>
                <div className={`h-20 rounded-lg ${cls}`} />
                <p className="text-body3 mt-2">{name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Colors */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold mb-4">Brand Colors</h3>

          <div className="flex gap-6">
            <div>
              <div className="w-32 h-20 rounded-lg bg-brand-orange" />
              <p className="mt-2 text-sm">Brand Orange</p>
            </div>

            <div>
              <div className="w-32 h-20 rounded-lg bg-brand-green" />
              <p className="mt-2 text-sm">Brand Green</p>
            </div>

            <div>
              <div className="w-32 h-20 rounded-lg bg-brand-greenSoft" />
              <p className="mt-2 text-sm">Brand Green Soft</p>
            </div>

            <div>
              <div className="w-32 h-20 rounded-lg bg-brand-red" />
              <p className="mt-2 text-sm">Brand Red</p>
            </div>
          </div>

        </div>



        {/* FONTS */}
        <div >
          <h2 className="text-h3 mt-10 mb-4">Fonts</h2>

          <div className="space-y-2">
            <div className="text-h1">Headline 1</div>
            <div className="text-h2">Headline 2</div>
            <div className="text-h3">Headline 3</div>
            <div className="text-h4">Headline 4</div>
            <div className="text-body1">Body 1</div>
            <div className="text-body2">Body 2</div>
            <div className="text-body3">Body 3</div>
          </div>
        </div>

      </section>
    </div>

    </>
  )
}

export default App
