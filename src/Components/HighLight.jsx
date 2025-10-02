import React from 'react'

export const HighLight = () => {
  return (
    <section className="py-20 bg-orange-50" id="features">
  <div className="container mx-auto px-6 flex flex-col items-center gap-12">
    <h2 className="text-4xl font-handlee font-bold text-gray-800 text-center">
      Crafted for Writers, Dreamers, and Storytellers ✍️
    </h2>
    <p className="text-gray-600 text-center max-w-2xl">
      At <span className="text-orange-600 font-semibold">Dot Blog</span>, we bring simplicity, inspiration, and connection to every writer’s journey — whether you're penning your first thought or your thousandth.
    </p>

    <div className="grid md:grid-cols-3 gap-10 mt-10 text-center">
      {/* Write Freely */}
      <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition duration-300">
        <div className="text-orange-600 text-4xl mb-4">
          ✏️
        </div>
        <h3 className="text-2xl font-bold mb-2 text-gray-800">Write Freely</h3>
        <p className="text-gray-600">
          Express your thoughts in a distraction-free editor that lets your words shine without clutter.
        </p>
      </div>

      {/* Read Seamlessly */}
      <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition duration-300">
        <div className="text-orange-600 text-4xl mb-4">
          🎧
        </div>
        <h3 className="text-2xl font-bold mb-2 text-gray-800">Read Seamlessly</h3>
        <p className="text-gray-600">
          Experience smooth, immersive reading with voice narration and instant language translation.
        </p>
      </div>

      {/* Grow Audience */}
      <div className="bg-white shadow-md rounded-2xl p-8 hover:shadow-lg transition duration-300">
        <div className="text-orange-600 text-4xl mb-4">
          🚀
        </div>
        <h3 className="text-2xl font-bold mb-2 text-gray-800">Grow Your Audience</h3>
        <p className="text-gray-600">
          Connect with readers, share your story, and build your personal brand under your own constellation of ideas.
        </p>
      </div>
    </div>
  </div>
</section>


    )
 }
