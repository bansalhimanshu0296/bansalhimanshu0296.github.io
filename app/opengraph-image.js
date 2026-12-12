import { ImageResponse } from 'next/og'
import { profile } from '../lib/content'

// Link-preview card shown when the site URL is pasted into LinkedIn, Slack, email and so on.
export const alt = `${profile.name}, ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  const core = ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS']
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#09090b', color: '#fafafa', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700 }}>H</div>
          <div style={{ fontSize: 26, color: '#a1a1aa', letterSpacing: 4, textTransform: 'uppercase' }}>{profile.role}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: '#a1a1aa', marginTop: 12, maxWidth: 950 }}>{profile.headline}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {core.map((t) => (
              <div key={t} style={{ fontSize: 24, padding: '8px 18px', borderRadius: 999, border: '1px solid #3f3f46', color: '#e4e4e7' }}>{t}</div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: '#818cf8' }}>{profile.location.split(', ').slice(0, 2).join(', ')}</div>
        </div>
      </div>
    ),
    size,
  )
}
