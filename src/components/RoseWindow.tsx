import type { Colour, Season } from '../lib/types'

const LEAD = '#17111f'

// Glass for each vestment colour: outer lights, petals, inner lights, roundels.
const GLASS: Record<Colour, [string[], string[], string[], string]> = {
  purple: [['#6d3f98', '#28408f'], ['#8d5bbd', '#3c5fc4'], ['#c79be8', '#5b2f86'], '#f0b93a'],
  white: [['#f3c44c', '#fdf3d3'], ['#ffe9a6', '#e8a52e'], ['#fffaf0', '#7fb6df'], '#c4303c'],
  gold: [['#f3c44c', '#fdf3d3'], ['#ffe9a6', '#e8a52e'], ['#fffaf0', '#7fb6df'], '#c4303c'],
  green: [['#2f8a58', '#175f6e'], ['#63b56f', '#24768a'], ['#c5df74', '#2a7d4d'], '#f3c04a'],
  red: [['#b92533', '#7a1a3e'], ['#e2513f', '#a01d3a'], ['#f7a13f', '#c42f36'], '#ffd766'],
  rose: [['#d9809a', '#a0527f'], ['#f0a9b8', '#c0688f'], ['#fbdbe0', '#d9809a'], '#f3c04a'],
  black: [['#4b4560', '#2d3550'], ['#6f6888', '#454f73'], ['#a9a3bd', '#5a5474'], '#e0c27a'],
}

const at = (angle: number, r: number) => {
  const a = ((angle - 90) * Math.PI) / 180
  return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`
}
const each = (n: number) => Array.from({ length: n }, (_, i) => i)

const star = (points: number, outer: number, inner: number) =>
  `M${each(points * 2)
    .map((i) => at((i * 180) / points, i % 2 ? inner : outer))
    .join('L')}Z`

/** The figure in the centre of the window. */
function Emblem({ season }: { season: Season }) {
  switch (season) {
    case 'Advent':
    case 'Christmas':
      return <path d={star(8, 21, 7)} fill="#fff6d6" />
    case 'Lent':
    case 'Triduum':
      return <path d="M96 79h8v13h13v8h-13v21h-8v-21H83v-8h13z" fill="#fff3dc" />
    case 'Easter':
      return <path d={star(12, 21, 13)} fill="#fff6d6" />
    default:
      return (
        <g fill="#f4eeb4">
          {[0, 90, 180, 270].map((a) => (
            <path key={a} d="M100 98C90 92 91 83 100 78c9 5 10 14 0 20z" transform={`rotate(${a} 100 100)`} />
          ))}
        </g>
      )
  }
}

/** A stained-glass rose window in the colour of the day. */
export function RoseWindow({ colour, season }: { colour: Colour; season: Season }) {
  const [outer, petals, inner, roundel] = GLASS[colour]
  return (
    <svg className="window" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="100" fill={LEAD} />
      <g stroke={LEAD} strokeWidth="1.6" strokeLinejoin="round">
        {each(24).map((i) => {
          const a = i * 15
          return (
            <path
              key={i}
              d={`M${at(a, 96)}A96 96 0 0 1 ${at(a + 15, 96)}L${at(a + 15, 82)}Q${at(a + 7.5, 73)} ${at(a, 82)}Z`}
              fill={outer[i % 2]}
            />
          )
        })}
        {each(12).map((i) => {
          const a = i * 30
          return (
            <g key={i}>
              <path
                d={`M${at(a, 36)}C${at(a - 15, 48)} ${at(a - 14, 68)} ${at(a, 79)}C${at(a + 14, 68)} ${at(a + 15, 48)} ${at(a, 36)}Z`}
                fill={petals[i % 2]}
              />
              <path d={`M${at(a, 44)}L${at(a - 5, 58)}L${at(a, 71)}L${at(a + 5, 58)}Z`} fill={inner[i % 2]} />
              <circle cx={at(a + 15, 71).split(' ')[0]} cy={at(a + 15, 71).split(' ')[1]} r="5.4" fill={roundel} />
            </g>
          )
        })}
        {each(12).map((i) => (
          <path
            key={i}
            d={`M${at(i * 30, 34)}A34 34 0 0 1 ${at(i * 30 + 30, 34)}L${at(i * 30 + 30, 25)}A25 25 0 0 0 ${at(i * 30, 25)}Z`}
            fill={inner[(i + 1) % 2]}
          />
        ))}
        <circle cx="100" cy="100" r="25" fill={outer[1] === '#fdf3d3' ? '#2b5fa5' : outer[1]} />
        <Emblem season={season} />
      </g>
    </svg>
  )
}
