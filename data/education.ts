/* =========================================================
   EDUCATION
   Chronologically descending (current first).
   ========================================================= */

export interface EducationEntry {
  /** Short label for the About timeline ("Eurofins · Software Eng."). */
  timelineLabel: string;
  period: string;
  institution: string;
  institutionHref?: string;
  location: string;
  /** Degree title — plain text portion. `degreeEmphasis`, when present, is rendered after it, preceded by an em dash. */
  degree: string;
  /** Italic portion of the degree title (e.g. "majoring in Artificial Intelligence"). */
  degreeEmphasis?: string;
  /** HTML string for the body paragraph — may contain <a> links. */
  descHtml: string;
}

export const educationEntries: EducationEntry[] = [
  {
    timelineLabel: 'HCMUS · MSc, AI',
    period: 'Dec 2024 — Dec 2026',
    institution: 'University of Science, Vietnam National University Ho Chi Minh City',
    location: 'Ho Chi Minh City, Vietnam',
    degree: 'Master of Science in Computer Science',
    degreeEmphasis: 'majoring in Artificial Intelligence',
    descHtml:
      'Pursuing research in computer vision and generative models under <a href="https://www.fit.hcmus.edu.vn/~tmtriet/" target="_blank" rel="noopener noreferrer">Assoc.&nbsp;Prof. Minh-Triet Tran</a>. <br>Thesis title: <em>Securing Digital Media through Deep Semantic Understanding and Analysis</em>. Thesis score: 9.46/10.00',
  },
  {
    timelineLabel: 'HCMUS · BSc',
    period: 'Oct 2020 — Oct 2024',
    institution: 'University of Science, Vietnam National University Ho Chi Minh City',
    location: 'Ho Chi Minh City, Vietnam',
    degree: 'Bachelor of Science in Computer Science',
    degreeEmphasis: 'Honors Program',
    descHtml:
      'Graduated rank 6/59. Supervised by <a href="https://www.fit.hcmus.edu.vn/~tmtriet/" target="_blank" rel="noopener noreferrer">Assoc.&nbsp;Prof. Minh-Triet Tran</a>. Defended undergraduate thesis with score 10.00/10.00; co-authored multiple papers during final-year research. <br>Thesis title: <em>Fake News Analysis and Detection</em>.',
  },
  {
    timelineLabel: 'LQD HSGS · Mathematics',
    period: 'Aug 2017 — Aug 2020',
    institution: 'Lê Quý Đôn High School for Gifted Students, Ho Chi Minh City',
    location: 'Ho Chi Minh City, Vietnam',
    degree: 'Gifted Student',
    degreeEmphasis: 'Mathematics',
    descHtml:
      'Specialized track in mathematics at one of Ho Chi Minh City\'s leading gifted high schools, building the analytical foundations that carried into computer science research.',
  },
];
