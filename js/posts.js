/* Notes, newest first. Shared by the home page and the Notes page.
 * [category, title, display date, read time, file, ISO date]
 * A post dated in the future stays hidden on arrocore.com until that day, so a scheduled post publishes itself.
 * On any other host (such as a preview) it shows with a "Scheduled" label. */
window.arrocorePosts = function (el, opts) {
  const posts = [
    ["Education", "Google’s $1 Billion FTC Settlement: What It Changes for Schools", "Jan 1, 2027", "4 min", "google-ftc-settlement-ai-search-schools", "2027-01-01"],
    ["Education", "Why We Forget, and What Makes Learning Last", "Dec 27, 2026", "4 min", "why-we-forget-what-makes-learning-last", "2026-12-27"],
    ["AI", "Self-Improving AI by Mid-2027? What Anthropic Has Said, and What It Hasn’t", "Dec 22, 2026", "4 min", "anthropic-self-improving-ai-mid-2027", "2026-12-22"],
    ["AI", "When Agents Drift: What OpenAI’s EIM1 Incident Teaches About Oversight", "Dec 21, 2026", "4 min", "openai-eim1-agents-goal-drift", "2026-12-21"],
    ["AI", "“1,000 Years of Science or 100 Years of Science in a Year”: Making Sense of AI’s Pace", "Dec 9, 2026", "4 min", "1000-years-or-100-years-of-science-in-a-year", "2026-12-09"],
    ["Workforce", "The Disappearing First Rung: AI and the Shift Away from Junior Jobs", "Nov 18, 2026", "4 min", "ai-and-the-disappearing-first-rung", "2026-11-18"],
    ["Workforce", "Equity Gaps: Who Wins and Who Loses as AI Transforms Healthcare and Education Jobs", "Oct 28, 2026", "4 min", "equity-gaps-ai-healthcare-education-jobs", "2026-10-28"],
    ["Case studies", "Case Studies: Hospitals and Universities That Successfully Integrated AI, and the Jobs They Created (or Eliminated)", "Oct 14, 2026", "4 min", "case-studies-hospitals-universities-ai-jobs", "2026-10-14"],
    ["Education", "Education’s Role in Preparing Students for Jobs That Don’t Exist Yet", "Aug 19, 2026", "3 min", "preparing-students-for-jobs-that-dont-exist-yet", "2026-08-19"],
    ["Education", "Why Soft Skills Still Matter More Than Ever in an AI-Driven Job Market", "Jun 17, 2026", "3 min", "why-soft-skills-matter-more-than-ever", "2026-06-17"],
    ["AI", "Multi-Agent Architecture: Four Implementation Approaches", "May 5, 2026", "8 min", "multi-agent-architecture-deep-dive", "2026-05-05"],
    ["AI", "Building Autonomous Systems with Claude AI", "Apr 10, 2026", "5 min", "building-autonomous-systems-with-claude", "2026-04-10"],
    ["Healthcare", "HIPAA-Compliant Data Pipelines", "Apr 7, 2026", "8 min", "hipaa-compliant-data-pipelines", "2026-04-07"],
    ["AI", "Training Agentic Architecture Through Scenario Education", "Mar 18, 2026", "9 min", "training-agentic-architecture-through-scenario", "2026-03-18"],
    ["Systems", "The Case for Boring Infrastructure", "Mar 3, 2026", "6 min", "the-case-for-boring-infrastructure", "2026-03-03"],
    ["Strategy", "Web Presence as a Competitive Advantage", "Feb 28, 2026", "7 min", "web-presence-competitive-advantage", "2026-02-28"],
    ["AI", "Multi-Agent LLM Architectures", "Feb 24, 2026", "12 min", "multi-agent-llm-architectures", "2026-02-24"],
    ["Healthcare", "EHR Integration Without Losing Your Mind", "Feb 19, 2026", "10 min", "ehr-integration-without-losing-your-mind", "2026-02-19"]
  ];
  opts = opts || {};
  const prefix = opts.prefix || '';
  const live = /(^|\.)arrocore\.com$/.test(location.hostname);
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const esc = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const visible = posts.filter(p => !live || p[5] <= today);
  const render = topic => {
    let list = topic ? visible.filter(p => slug(p[0]) === topic) : visible;
    if (opts.limit) list = list.slice(0, opts.limit);
    el.innerHTML = list.map(([c, t, d, r, u, iso]) => {
      const when = iso > today ? `<span class="sched">Scheduled</span> · ${d}` : d;
      return `<a href="${prefix}${u}"><strong>${esc(t)}</strong><span class="cat">${c}</span><em>${when} · ${r} read</em></a>`;
    }).join('');
  };
  if (!opts.filter) { render(''); return; }
  /* Topic filter: one button per category, most notes first, plus All. */
  const counts = {};
  visible.forEach(p => { counts[p[0]] = (counts[p[0]] || 0) + 1; });
  const topics = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  let current = new URLSearchParams(location.search).get('topic') || '';
  if (!topics.some(t => slug(t) === current)) current = '';
  const btn = (key, label, n) => `<button type="button" data-topic="${key}" aria-pressed="${key === current}">${esc(label)} <span>${n}</span></button>`;
  opts.filter.innerHTML = btn('', 'All', visible.length) + topics.map(t => btn(slug(t), t, counts[t])).join('');
  opts.filter.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    current = b.dataset.topic;
    opts.filter.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const url = new URL(location.href);
    if (current) url.searchParams.set('topic', current); else url.searchParams.delete('topic');
    history.replaceState(null, '', url);
    render(current);
  });
  render(current);
};
