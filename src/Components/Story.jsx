import React from 'react'

export const Story = () => {
  return (
    <section className="pt-16 " id="about">
    <div className="container px-6 py-12 md:flex items-center rounded-lg  justify-evenly gap-10">
    <div className="md:w-1/3">
      <img src="src\assets\home1.jpg" alt="About" className="rounded-2xl shadow-lg" />
    </div>
    <div className="md:w-1/2 mt-6 md:mt-0">
      <h2 className="text-3xl font-bold text-orange-600 mb-4">Our Story</h2>
      <p className="text-gray-700 leading-relaxed">
        We believe every story — no matter how small — deserves a place under the stars.

        Here, every dot holds a world of meaning — a thought whispered into the vastness, a memory etched in time, a voice that dares to be heard.

        We celebrate the thinkers, the dreamers, the wanderers who pen their truth — one word, one verse, one reflection at a time.

        Whether it’s a midnight musing, a historical echo, or a timeless idea, Dot Blog is your constellation of stories — each one shining bright in the digital cosmos.
      </p>
    </div>
     </div>
    </section>
  )
}
