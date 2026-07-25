import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import fitment from '../../data/fitment.json'
import { products } from '../lib/catalog'

/**
 * Vehicle application guide.
 *
 * This is the flagship feature. Competitive research across 24 vendors found that NOT ONE
 * wheel-weight supplier, manufacturer or distributor, offers any interactive way to determine the
 * correct weight for a wheel: the category leader ships a 2018 PDF and a printed wall chart, and
 * its own "Application Chart" nav item resolves to an empty page. Meanwhile every TPMS vendor has
 * a year/make/model lookup, so the pattern is already normalised one category over.
 *
 * SAFETY: fitment data is advisory. The wrong clip profile on a customer's wheel is a real failure
 * mode, so the guide always states that the rim flange should be verified with a gauge, exactly as
 * the printed catalog does. Every year cell was extracted twice, independently, and reconciled;
 * anything that could not be read confidently was dropped rather than guessed.
 */

const CODE_MEANING = {
  REG: 'Standard steel-wheel clip',
  AW: 'Alloy wheel clip',
  IAW: 'Alloy wheel clip, taller flange grip',
  MC: 'MC clip profile',
  T: 'T clip profile',
  FN: 'FN clip profile',
  EN: 'EN clip profile',
  TALINC: 'TALINC clip profile',
  ADH: 'Adhesive (tape) weight, not a clip-on',
}

function seriesFor(code) {
  // Map a fitment code to the STS series codes that actually carry it.
  const map = { FN: ['FNc'], IAW: ['IAWc'], AW: ['AW', 'AWc'], MC: ['MC', 'MCc'], T: ['Tc'], REG: ['REG'] }
  const series = map[code] || []
  return products.filter((p) => series.includes(p.seriesCode))
}

export default function ApplicationGuide() {
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')

  const rows = fitment.rows || []
  const ready = rows.length > 0

  const makes = useMemo(() => [...new Set(rows.map((r) => r.make))].sort(), [rows])
  const models = useMemo(
    () => [...new Set(rows.filter((r) => r.make === make).map((r) => r.model))].sort(),
    [rows, make]
  )
  const years = useMemo(() => {
    const row = rows.find((r) => r.make === make && r.model === model)
    return row ? row.years.map((y) => y.year).sort((a, b) => b - a) : []
  }, [rows, make, model])

  const answer = useMemo(() => {
    if (!make || !model || !year) return null
    const row = rows.find((r) => r.make === make && r.model === model)
    const hit = row?.years.find((y) => String(y.year) === String(year))
    if (!hit) return null
    const codes = Array.isArray(hit.code) ? hit.code : [hit.code]
    return { codes, matches: codes.flatMap((c) => (c === 'ADH' ? [] : seriesFor(c))) }
  }, [rows, make, model, year])

  return (
    <div className="page">
      <h1>Application guide</h1>
      <p className="page__lede">
        Find the clip profile specified for a vehicle, then pick the size you need.
      </p>

      <div className="notice notice--warn">
        <p>
          <strong>Reference only.</strong> Applications are a guide and may not cover every make,
          model or trim. Always verify the rim flange with a gauge before fitting, check brake
          caliper clearance, and use coated weights on alloy wheels. Fitting the wrong weight can
          damage the wheel or affect braking.
        </p>
      </div>

      {!ready ? (
        <div className="empty">
          <h2>Vehicle data is being prepared</h2>
          <p>
            The lookup is built and the vehicle tables are being transcribed from the printed
            application chart. In the meantime, the clip profiles themselves are explained in the
            technical resources, and the whole range is browsable by profile.
          </p>
          <p>
            <Link to="/resources#part-number-decoder" className="btn btn--primary">Part number decoder</Link>{' '}
            <Link to="/catalog/clip-on-wheel-weights" className="btn btn--ghost">Browse clip-on weights</Link>
          </p>
        </div>
      ) : (
        <>
          <form className="ymm" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="make">Make</label>
              <select id="make" value={make} onChange={(e) => { setMake(e.target.value); setModel(''); setYear('') }}>
                <option value="">Select a make</option>
                {makes.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="model">Model</label>
              <select id="model" value={model} disabled={!make} onChange={(e) => { setModel(e.target.value); setYear('') }}>
                <option value="">Select a model</option>
                {models.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="year">Year</label>
              <select id="year" value={year} disabled={!model} onChange={(e) => setYear(e.target.value)}>
                <option value="">Select a year</option>
                {years.map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
          </form>

          {answer && (
            <section className="ymm__answer" aria-live="polite">
              <h2>
                {year} {make} {model}
              </h2>
              <ul className="ymm__codes">
                {answer.codes.map((c) => (
                  <li key={c}>
                    <span className="badge badge--lg mono">{c}</span>
                    <span>{CODE_MEANING[c] || c}</span>
                  </li>
                ))}
              </ul>
              {answer.matches.length > 0 && (
                <p>
                  <Link
                    className="btn btn--primary"
                    to={`/catalog/clip-on-wheel-weights?clipProfile=${encodeURIComponent(answer.codes[0])}`}
                  >
                    Show matching part numbers
                  </Link>
                </p>
              )}
            </section>
          )}
        </>
      )}
    </div>
  )
}
