import { useLayoutEffect, useRef, useState } from 'react'
import { bookAbbreviation } from '../bookAbbreviations'

// The header's "1 Thessalonians 5". On a narrow screen the chapter number always shows: the
// book name gives way, first to its usual abbreviation ("1 Thess 5", for English translations),
// then, if even that doesn't fit, to an ellipsis.

interface Props {
  bookId: string
  book: string
  chapter: number
  english: boolean
}

export function PassageTitle({ bookId, book, chapter, english }: Props) {
  const box = useRef<HTMLSpanElement>(null)
  const full = useRef<HTMLSpanElement>(null)
  const short = bookAbbreviation(bookId, english)
  const [fits, setFits] = useState(true)

  // Whether the whole name fits: its width (from an invisible copy) against the room the title
  // has plus the header's free space, so it grows back once there's room again.
  useLayoutEffect(() => {
    const el = box.current
    const header = el?.closest('.header-inner')
    if (!el || !short) return
    const measure = () => {
      const free = header?.querySelector<HTMLElement>('.spacer')?.offsetWidth ?? 0
      setFits((full.current?.offsetWidth ?? 0) <= el.clientWidth + free + 0.5)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    if (header) observer.observe(header)
    return () => observer.disconnect()
  }, [short, book, chapter])

  return (
    <span className="pill-text passage-title" ref={box} title={`${book} ${chapter}`}>
      <span className="passage-book">{fits || !short ? book : short}</span>
      <span className="passage-chapter">{chapter}</span>
      {short && (
        <span className="passage-measure" ref={full} aria-hidden="true">
          {book} {chapter}
        </span>
      )}
    </span>
  )
}
