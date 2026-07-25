import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import fitment from '../../data/fitment.json'
import { products } from '../lib/catalog'

/**
 * Vehicle application guide.
 *
 * The flagship feature. Across 24 competitors checked, not one wheel-weight supplier -
 * manufacturer or distributor - offers any interactive way to find the right weight for a wheel.
 * The category leader ships a 2018 PDF and its own "Application Chart" page renders empty, while
 * every TPMS supplier one category over has had a year/make/model lookup for years.
 *
 * SAFETY. Fitting the wrong clip profile is a real failure, not a cosmetic one, so:
 *   - every cell was transcribed twice independently and adjudicated against the image
 *   - cells that could not be read confidently were dropped, never guessed
 *   - the advisory to verify with a rim gauge is on the page, not buried, exactly as the
 *     printed catalog does it
 *   - where the guide specifies a profile STS does not stock, we say so rather than
 *     substituting something close
 */

const STOCKED_SERIES = {
  FN: ['FNc'],
  IAW: ['IAWc'],
  AW: ['AW', 'AWc'],
  MC: ['MC', 'MCc'],
  T: ['Tc'],
  REG: ['REG'],
}

function partsFor(code) {
  const series = STOCKED_SERIES[code]
  if (!series) return []
  return products.filter((p) => series.includes(p.seriesCode))
}

const titleCase = (s) =>
  String(s)
    .replace(/[\w']+/g, (w) => w[0] + w.slice(1).toLowerCase())
    .replace(/&/g, ' & ')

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
    return codes.map((c) => ({
      code: c,
      meaning: fitment.codes?.[c] || c,
      adhesive: c === 'ADH',
      parts: partsFor(c),
    }))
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
          <p>The clip profiles are explained in the technical resources in the meantime.</p>
          <Link to="/resources" className="btn btn--primary">Technical resources</Link>
        </div>
      ) : (
        <>
          <form className="ymm" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label htmlFor="make">Make</label>
              <select
                id="make"
                value={make}
                onChange={(e) => { setMake(e.target.value); setModel(''); setYear('') }}
              >
                <option value="">Select a make</option>
                {makes.map((m) => <option key={m} value={m}>{titleCase(m)}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="model">Model</label>
              <select
                id="model"
                value={model}
                disabled={!make}
                onChange={(e) => { setModel(e.target.value); setYear('') }}
              >
                <option value="">{make ? 'Select a model' : 'Choose a make first'}</option>
                {models.map((m) => <option key={m} value={m}>{titleCase(m)}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="year">Year</label>
              <select id="year" value={year} disabled={!model} onChange={(e) => setYear(e.target.value)}>
                <option value="">{model ? 'Select a year' : 'Choose a model first'}</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </form>

          {answer && (
            <section className="ymm__answer" aria-live="polite">
              <h2>
                {year} {titleCase(make)} {titleCase(model)}
              </h2>

              {answer.map((a) => (
                <div key={a.code} className="ymm__result">
                  <p className="ymm__codeline">
                    <span className="badge badge--lg mono">{a.code}</span>
                    <span>{a.meaning}</span>
                  </p>

                  {a.adhesive ? (
                    <p>
                      This application takes an adhesive tape weight rather than a clip-on.{' '}
                      <Link to="/catalog/adhesive-wheel-weights">Browse adhesive weights</Link>.
                    </p>
                  ) : a.parts.length > 0 ? (
                    <p>
                      <Link
                        className="btn btn--primary"
                        to={`/catalog/clip-on-wheel-weights?clipProfile=${encodeURIComponent(a.code)}`}
                      >
                        Show the {a.code} range ({a.parts.length} part numbers)
                      </Link>
                    </p>
                  ) : (
                    // Say so rather than substituting a profile that is merely close. The EN
                    // profile appears in the printed guide but is not in the current price list.
                    <p>
                      We do not currently list the {a.code} profile.{' '}
                      <Link to="/contact">Contact us</Link> and we will confirm availability.
                    </p>
                  )}
                </div>
              ))}

              <p className="ymm__note">Verify the rim flange with a gauge before fitting.</p>
            </section>
          )}

          <p className="ymm__provenance">
            {fitment.cellCount.toLocaleString()} applications across {fitment.makeCount} makes and{' '}
            {fitment.rowCount} models, transcribed from the STS product catalog. Each entry was read
            twice independently and checked against the printed chart. Anything that could not be
            read with confidence was left out rather than guessed.
          </p>
        </>
      )}
    </div>
  )
}
