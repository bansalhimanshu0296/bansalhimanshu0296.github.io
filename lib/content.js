// All site content lives in /data as JSON. Edit those files, push, and Vercel redeploys.
// Array order in each file is the order shown on the page.
import profile from '../data/profile.json'
import socials from '../data/socials.json'
import experience from '../data/experience.json'
import education from '../data/education.json'
import projects from '../data/projects.json'
import skillData from '../data/skills.json'

export { profile, socials, experience, education, projects }
export const skills = skillData.skills
export const iconFor = (title) => skillData.icons[title]
// Black logos get inverted in dark mode so they stay visible.
export const iconClass = (title) => ((skillData.darkIcons || []).includes(title) ? 'dark:invert' : '')

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
// "2024-11" -> "Nov 2024"; null -> "Present"
export const formatMonth = (ym) => {
  if (!ym) return 'Present'
  const [y, m] = ym.split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

import highlights from '../data/highlights.json'
import caseStudies from '../data/caseStudies.json'
export { highlights, caseStudies }
