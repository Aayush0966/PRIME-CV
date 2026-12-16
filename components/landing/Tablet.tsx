'use client';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { CircleCheck, Download, LayoutGrid, PenLine } from 'lucide-react';
import { getPreset } from '@/lib/cv/roles';
import Brand from '@/components/ui/Brand';
import { useTabletMotion } from './useTabletMotion';

const jobs = [
  ['designer', 'product-designer'],
  ['developer', 'frontend'],
  ['business', 'operations'],
].map(([field, id]) => ({
  role: field + ':' + id,
  ...getPreset(field, id)!,
}));
const layouts = ['Studio', 'Classic', 'Index'];
const colors = [
  ['Orange', '#c9460d'],
  ['Forest', '#225b50'],
  ['Violet', '#544783'],
  ['Navy', '#20344c'],
  ['Brick', '#9a3932'],
];
const panels = [
  ['Content', PenLine],
  ['Design', LayoutGrid],
  ['Check', CircleCheck],
] as const;

export default function Tablet() {
  const track = useTabletMotion();
  const [panel, setPanel] = useState('Content');
  const [first, setFirst] = useState('Maya');
  const [last, setLast] = useState('Shrestha');
  const [email, setEmail] = useState('maya@example.com');
  const [job, setJob] = useState(jobs[0]);
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const summary = summaries[job.role] ?? job.summary;
  const [layout, setLayout] = useState(0);
  const [tone, setTone] = useState(colors[0][1]);
  const checks = [
    first.trim() && last.trim() ? 'Full name included' : 'Add your full name',
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'Email looks valid' : 'Enter a valid email',
    summary.trim().length >= 60 ? 'Profile has enough detail' : 'Add detail to your profile',
    /\d/.test(summary) ? 'Profile includes a number' : 'Consider adding a measurable result',
  ];
  return (
    <div ref={track} className="device-track">
      <div className="device-pin">
        <section className="demo" aria-label="Try the CV editor">
          <div className="window">
            <div className="bar row">
              <div className="tools">
                <span className="brand">
                  <Brand />
                </span>
                <span className="docname tools">
                  My CV <PenLine className="ico" />
                </span>
              </div>
              <div className="tools">
                <span className="saved tools">
                  <CircleCheck className="ico" />
                  Live preview
                </span>
                <button
                  className="btn hot"
                  onClick={() => window.print()}
                  title="Choose Save as PDF in the print dialog"
                >
                  <Download className="ico" />
                  Download PDF
                </button>
              </div>
            </div>
            <div className="workspace">
              <div className="side" role="group" aria-label="Editor controls">
                {panels.map(([label, Icon]) => (
                  <button key={label} aria-pressed={panel === label} onClick={() => setPanel(label)}>
                    <Icon className="ico" />
                    {label}
                  </button>
                ))}
              </div>
              <div className="form" key={panel}>
                {panel === 'Content' && (
                  <>
                    <h3>Personal details</h3>
                    <p>Try editing this sample. Changes appear live.</p>
                    <div className="twocol">
                      <label>
                        First name
                        <input
                          value={first}
                          maxLength={18}
                          autoComplete="off"
                          onChange={(e) => setFirst(e.target.value)}
                        />
                      </label>
                      <label>
                        Last name
                        <input
                          value={last}
                          maxLength={18}
                          autoComplete="off"
                          onChange={(e) => setLast(e.target.value)}
                        />
                      </label>
                    </div>
                    <label>
                      Job title
                      <select value={job.role} onChange={(e) => setJob(jobs[e.target.selectedIndex])}>
                        {jobs.map((j) => (
                          <option key={j.role} value={j.role}>
                            {j.jobTitle}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Email
                      <input
                        type="email"
                        value={email}
                        maxLength={90}
                        autoComplete="off"
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                    <label>
                      Professional summary
                      <textarea
                        rows={4}
                        maxLength={360}
                        value={summary}
                        onChange={(e) => setSummaries({ ...summaries, [job.role]: e.target.value })}
                      />
                    </label>
                  </>
                )}
                {panel === 'Design' && (
                  <>
                    <h3>Design</h3>
                    <p>Choose a layout for this sample.</p>
                    {layouts.map((name, i) => (
                      <button
                        className="choice"
                        key={name}
                        aria-pressed={layout === i}
                        onClick={() => {
                          setLayout(i);
                          setTone(colors[i][1]);
                        }}
                      >
                        {name}
                      </button>
                    ))}
                    <h4>Accent colour</h4>
                    <div className="swatches">
                      {colors.map(([title, color]) => (
                        <button
                          key={color}
                          aria-pressed={tone === color}
                          aria-label={title}
                          style={{ '--c': color } as CSSProperties}
                          onClick={() => setTone(color)}
                        />
                      ))}
                    </div>
                    <a className="textlink" href="#templates">
                      Explore all editor templates →
                    </a>
                  </>
                )}
                {panel === 'Check' && (
                  <>
                    <h3>CV check</h3>
                    <p>A quick review of this sample.</p>
                    {checks.map((item) => (
                      <div className="status" key={item}>
                        {item}
                      </div>
                    ))}
                    <p>Replace sample achievements with your own work before applying.</p>
                  </>
                )}
                <Link className="textlink" href={'/dashboard?role=' + job.role}>
                  Open full editor →
                </Link>
                <p>Only the role carries over to a new CV. Sample edits stay here.</p>
              </div>
              <div className="paperarea" tabIndex={0} role="region" aria-label="Sample CV">
                <div className="caption">
                  <span>
                    <i /> Preview
                  </span>
                  <span>A4 · Sample</span>
                </div>
                <div
                  key={job.role + layout}
                  className="sheet"
                  data-layout={layout}
                  style={{ '--paper-tone': tone } as CSSProperties}
                >
                  <div className="monogram" aria-hidden>
                    <b>{(first.slice(0, 1) + last.slice(0, 1)).toUpperCase()}</b>
                  </div>
                  <div className="name">{[first, last].join(' ').trim() || 'Your name'}</div>
                  <div className="role">{job.jobTitle}</div>
                  <div className="contact">{email && email + ' · '}Kathmandu, Nepal</div>
                  <h4>Profile</h4>
                  <p className="summary">{summary}</p>
                  <h4>Experience</h4>
                  <div className="work">
                    <time>2023 – Present</time>
                    <strong>{job.jobTitle} · Forma</strong>
                    <p>{job.bullets[0]}</p>
                    <time>2020 – 2023</time>
                    <strong>{job.jobTitle} · North</strong>
                    <p>{job.bullets[1]}</p>
                  </div>
                  <h4>Skills</h4>
                  <p>{job.skills.slice(0, 5).join(' · ')}</p>
                  <h4>Education</h4>
                  <strong>Kathmandu University</strong>
                  <p>Bachelor’s degree · 2019</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
