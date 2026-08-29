import { makerNotes } from '../data.js'

function NoteCard({ note }) {
  return (
    <article className="maker-note" tabIndex="0">
      <span>{note.material}</span>
      <h3>{note.method}</h3>
      <p>{note.value}</p>
    </article>
  )
}

function NoteTrack({ notes, reverse = false }) {
  const repeated = [...notes, ...notes]
  return (
    <div className={`note-row ${reverse ? 'note-row--reverse' : ''}`}>
      <div className="note-track">
        {repeated.map((note, index) => (
          <NoteCard note={note} key={`${note.material}-${index}`} />
        ))}
      </div>
    </div>
  )
}

export function MakerNotes() {
  return (
    <section className="section notes-section" aria-labelledby="notes-title">
      <div className="section-heading section-heading--wide reveal">
        <h2 className="manual-title" id="notes-title">
          소재보다 중요한 것은
          <br />
          소재를 다루는 방식입니다.
        </h2>
        <p className="manual-copy manual-copy--single">
          실제 고객 후기가 준비되기 전까지, 제품의 구조와 착용 가치를 제작 노트로 소개합니다.
        </p>
      </div>
      <div className="notes-marquee" aria-label="FLOWAX 제작 노트">
        <NoteTrack notes={makerNotes.slice(0, 3)} />
        <NoteTrack notes={makerNotes.slice(3)} reverse />
      </div>
    </section>
  )
}
