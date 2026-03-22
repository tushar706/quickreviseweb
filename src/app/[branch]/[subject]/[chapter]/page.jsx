import { notFound } from 'next/navigation'
import Navbar from '../../../../components/ui/Navbar'
import Footer from '../../../../components/ui/Footer'
import ReaderClient from '../../../../components/reader/ReaderClient'
import { BRANCHES, SUBJECTS, CHAPTERS, findBranch, findSubject, slugify } from '../../../../data'
import { getContent } from '../../../../data/content'

export async function generateStaticParams() {
  const params = []
  BRANCHES.forEach(b => {
    ;(SUBJECTS[b.id] || []).forEach(sub => {
      const chapters = CHAPTERS[sub] || []
      chapters.forEach((_, i) => {
        params.push({ branch: b.id, subject: slugify(sub), chapter: `chapter-${i + 1}` })
      })
    })
  })
  return params
}

export async function generateMetadata({ params }) {
  const branch   = findBranch(params.branch)
  const subject  = findSubject(params.branch, params.subject)
  if (!branch || !subject) return {}
  const chapterNum = parseInt(params.chapter.replace('chapter-', ''))
  const chapters   = CHAPTERS[subject] || []
  const chName     = chapters[chapterNum - 1] || ''
  const content    = getContent(branch.id, subject, chName)
  return {
    title: `${chName} — ${subject} GATE ${branch.short} Notes | QuickRevise`,
    description: content.desc,
    keywords: [`${chName}`, `${subject}`, `GATE ${branch.short}`, 'engineering notes', 'GATE preparation'],
    openGraph: {
      title: `${chName} — ${subject} | QuickRevise`,
      description: content.desc,
      type: 'article',
    },
  }
}

export default function ReaderPage({ params }) {
  const branch  = findBranch(params.branch)
  const subject = findSubject(params.branch, params.subject)
  if (!branch || !subject) notFound()

  const chapters   = CHAPTERS[subject] || []
  const chapterNum = parseInt(params.chapter.replace('chapter-', ''))
  if (isNaN(chapterNum) || chapterNum < 1 || chapterNum > chapters.length) notFound()

  const chName  = chapters[chapterNum - 1]
  const content = getContent(branch.id, subject, chName)
  const allSubjects = SUBJECTS[branch.id] || []

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column' }}>
      <Navbar />
      <ReaderClient
        branch={branch}
        subject={subject}
        chapterName={chName}
        chapterNum={chapterNum}
        chapters={chapters}
        allSubjects={allSubjects}
        content={content}
        subjectSlug={params.subject}
        branchId={params.branch}
      />
      <Footer />
    </div>
  )
}
