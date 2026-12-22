"use client"

import { useState } from "react"
import { Card } from "@/components/ui/Card"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { ShowMoreButton } from "@/components/ui/ShowMoreButton"
import { talksData, Talk } from "@/data"

const INITIAL_COUNT = 6
const STEP = 6

// talksData is kept in reverse chronological order
const groupByYear = (talks: Talk[]) =>
  talks.reduce<{ year: number; talks: Talk[] }[]>((groups, talk) => {
    const last = groups[groups.length - 1]
    if (last?.year === talk.year) last.talks.push(talk)
    else groups.push({ year: talk.year, talks: [talk] })
    return groups
  }, [])

export const TalksSection = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)

  const displayedTalks = talksData.slice(0, visibleCount)

  const showLess = () => {
    setVisibleCount(INITIAL_COUNT)
    // The collapsed list is much shorter, so bring its start back into view
    document.getElementById("talks-section")?.scrollIntoView()
  }

  return (
    <section id="talks-section" className="mb-16 sm:mb-20 scroll-mt-20 sm:scroll-mt-24">
      <SectionHeader>Talks</SectionHeader>
      <Card>
        <div id="talks-list" className="space-y-8">
          {groupByYear(displayedTalks).map(({ year, talks }) => (
            <div key={year} className="sm:flex sm:gap-6">
              <h3 className="sm:w-28 flex-shrink-0 mb-2 sm:mb-0 text-sm font-semibold tabular-nums text-accent">
                {year}
              </h3>
              <ul className="flex-1 min-w-0 space-y-4">
                {talks.map((talk) => (
                  <li key={`${talk.title}-${talk.date}`}>
                    <p className="font-medium leading-snug text-nord1">{talk.title}</p>
                    <p className="mt-0.5 text-sm text-nord3">
                      <span className="whitespace-nowrap">
                        {talk.date}
                        <span aria-hidden="true"> ·</span>
                        <span className="sr-only">,</span>
                      </span>{" "}
                      {talk.locationLink && talk.locationLinkLabel ? (
                        <>
                          <a
                            href={talk.locationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                          >
                            {talk.locationLinkLabel}
                          </a>
                          {talk.location ? `, ${talk.location}` : ""}
                        </>
                      ) : (
                        talk.location
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {talksData.length > INITIAL_COUNT && (
        <ShowMoreButton
          shown={displayedTalks.length}
          total={talksData.length}
          noun="talks"
          controls="talks-list"
          onShowMore={() => setVisibleCount((count) => count + STEP)}
          onShowLess={showLess}
        />
      )}
    </section>
  )
}
