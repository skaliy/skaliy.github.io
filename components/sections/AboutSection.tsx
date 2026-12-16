import { profile } from "@/data"

const focusAreas = [
  { title: "Medical image analysis", text: "Deep learning for radiology, developed together with clinicians." },
  { title: "Radiology reports", text: "Language models that help patients understand what was written." },
  { title: "Software engineering", text: "Building, deploying and teaching applied AI systems." },
]

export const AboutSection = () => {
  return (
    <section
      id="about-section"
      aria-labelledby="about-heading"
      className="mb-16 sm:mb-20 scroll-mt-20 sm:scroll-mt-24"
    >
      {/* The sidebar shows the portrait from md up */}
      <picture>
        <source srcSet="/skaliy.webp" type="image/webp" />
        <img
          src="/skaliy.png"
          alt={`Portrait of ${profile.name}`}
          className="md:hidden mb-6 w-28 h-32 rounded-sm object-cover"
          width={112}
          height={128}
        />
      </picture>

      <h1
        id="about-heading"
        className="font-serif text-4xl sm:text-5xl xl:text-6xl font-normal leading-[1.08] tracking-tight text-nord0 dark:text-nord6 text-balance"
      >
        {profile.name}
      </h1>

      <p className="mt-4 mb-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-3 gap-y-1 text-base font-medium text-accent dark:text-nord8">
        {profile.roles.map((role, index) => (
          <span key={role} className="flex gap-x-3">
            {index > 0 && <span aria-hidden="true" className="hidden sm:inline">·</span>}
            {role}
          </span>
        ))}
      </p>

      <div className="space-y-4 text-base sm:text-lg leading-relaxed text-nord2 dark:text-nord4 max-w-2xl">
        <p>
          I am an associate professor at the Western Norway University of Applied
          Sciences (HVL) in Bergen, where I teach and research AI and software
          engineering. Alongside this, I work part-time at the Mohn Medical Imaging
          and Visualization Centre (MMIV), collaborating with radiologists on
          medical image analysis and reporting.
        </p>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6 border-t border-nord4 dark:border-nord2 pt-6">
        {focusAreas.map((area) => (
          <div key={area.title}>
            <dt className="font-serif text-lg text-nord1 dark:text-nord6">{area.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-nord3 dark:text-nord4">{area.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
