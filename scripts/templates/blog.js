import { heroDecor } from '../lib/brand.js';
import { SITE, TEAM, findService, serviceUrl } from '../../content/site.js';
import { sourcesIn } from '../lib/content-helpers.js';
import {
  ORG_ID,
  arrow,
  breadcrumbSchema,
  crumbsNav,
  esc,
  eyebrow,
  faqBlock,
  faqSchema,
  icon,

  page,
  plain,
  sectionHead,
  updatedLine,
  video,
} from '../lib/ui.js';

// Blog categories, in tab order. A post has one `category` and optional
// `tags` naming extra categories it should also be listed under.
export const CATEGORY_STYLE = {
  GoHighLevel: { accent: '#0284c7', icon: 'layers' },
  'AI Calling Bots': { accent: '#1d8fe1', icon: 'phone' },
  'Chatbots & Automation': { accent: '#1d8fe1', icon: 'chat' },
  'Industry Guides': { accent: '#0769b4', icon: 'building' },
  'Lead Generation': { accent: '#0769b4', icon: 'funnel' },
  Statistics: { accent: '#38bdf8', icon: 'chart' },
  Guides: { accent: '#6bb3ec', icon: 'book' },
};

// URL hash for a topic tab, e.g. /blog/#ai-calling-bots
export const topicSlug = (c) => slugify(c);

const catsOf = (post) => [post.category, ...(post.tags ?? [])];

const slugify = (s) =>
  plain(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Adds ids to every <h2> and returns the table of contents.
const withToc = (html) => {
  const toc = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const id = slugify(inner);
    toc.push({ id, text: plain(inner) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
};

// Mid-article box (audit plan): placed before the middle H2 of posts with 3+ sections.
const withMidCta = (html, slug) => {
  const parts = html.split(/(?=<h2[\s>])/);
  if (parts.length < 4) return html;
  const mid = Math.floor(parts.length / 2);
  const box = `<aside class="post-cta not-prose" aria-label="Get this built">
  <p class="post-cta__title">Want this built for your business in 10 days?</p>
  <p class="post-cta__text">We set it up on your number, prices and service area. Every plan starts with a 14-day free trial.</p>
  <div class="post-cta__actions"><a href="/book-meeting.html?source=blog-${slug}" class="cta cta-md cta-coral" data-cta="section_blog">Book my free call</a><a href="/#try" class="cta cta-md cta-ghost" data-cta="section_blogdemo">Try our AI</a></div>
</aside>
`;
  parts.splice(mid, 0, box);
  return parts.join('');
};

export const readMinutes = (post) => Math.max(3, Math.round(plain(post.body).split(' ').length / 220));

export const postCard = (post, filterable = false) => {
  const style = CATEGORY_STYLE[post.category];
  if (!style) throw new Error(`Unknown blog category "${post.category}" in ${post.slug}`);
  return `
          <a href="/blog/${post.slug}/"${filterable ? ` data-cats="${catsOf(post).map(slugify).join(' ')}"` : ''} data-reveal class="group glass-card glass-card-rail glass-card-bloom flex flex-col" style="--accent: ${style.accent}">
            <div class="flex items-center justify-between gap-3">
              <span class="pill-accent" style="--accent: ${style.accent}">${icon(style.icon, 'size-3.5')}${post.category}</span>
              <span class="text-tagline-3 text-secondary/60">${readMinutes(post)} min read</span>
            </div>
            <h3 class="text-heading-6 mt-5 font-semibold text-secondary">${post.title}</h3>
            <p class="text-tagline-2 mt-2.5 flex-1 text-secondary/60">${post.excerpt}</p>
            <div class="mt-5 flex items-center justify-between">
              <span class="text-tagline-3 text-secondary/60">${updatedLine(post.updated ?? post.date)}</span>
              <span class="link-arrow" style="color: color-mix(in srgb, ${style.accent} 75%, #0c1220)">Read${arrow()}</span>
            </div>
          </a>`;
};

export const renderPost = (post, allPosts) => {
  const path = `/blog/${post.slug}/`;
  const style = CATEGORY_STYLE[post.category];
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog/' },
    { name: post.title, url: path },
  ];
  const { html: rawHtml, toc } = withToc(post.body);
  const html = withMidCta(rawHtml, post.slug);
  const sources = sourcesIn(post.body);
  // Optional Voxilai Short (key from content/videos.js) shown above the article.
  const postVideo = post.video ? video({ key: post.video }) : null;
  const extraSources = post.extraSources ?? [];
  const related = post.related.map((s) => allPosts.find((p) => p.slug === s)).filter(Boolean);
  // Every other post in the same topic (category or tag), newest first, so
  // each article gets incoming links from its whole topic cluster.
  const moreInTopic = allPosts
    .filter((p) => p.slug !== post.slug && !post.related.includes(p.slug) && catsOf(p).includes(post.category))
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date) || a.title.localeCompare(b.title))
    .slice(0, 10);
  const mins = readMinutes(post);
  const author = TEAM[post.author ?? 'abdul-moeez'];

  const body = `
    <section class="page-hero page-hero--compact !pb-12 md:!pb-16">
      <span class="grid-field" aria-hidden="true"></span>
      ${heroDecor()}
      <span class="orb -top-28 left-[10%] size-[420px] animate-drift" style="--orb: ${style.accent}; --orb-opacity: 0.26" aria-hidden="true"></span>
      <span class="orb top-1/3 -right-24 size-[360px] animate-drift-slow" style="--orb: #0769b4; --orb-opacity: 0.16" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${crumbsNav(crumbs)}
        <div class="mt-8 max-w-4xl">
          ${eyebrow(post.category, style.accent)}
          <h1 data-reveal class="text-heading-4 sm:text-heading-3 lg:text-heading-2 font-semibold tracking-tight text-secondary">${post.title}</h1>
          <p data-reveal class="text-tagline-1 mt-5 max-w-3xl text-secondary/65 md:text-lg">${post.excerpt}</p>
          <div data-reveal class="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-tagline-3 text-secondary/60">
            <span class="inline-flex items-center gap-2.5"><img src="${author.avatar}" alt="${author.name}" width="28" height="28" class="size-7 rounded-full object-cover object-top ring-2 ring-white" /><span><span class="font-semibold text-secondary">${author.name}</span> · ${author.role}</span></span>
            <span>Published ${updatedLine(post.date)}</span>
            ${post.updated && post.updated !== post.date ? `<span>Updated ${updatedLine(post.updated)}</span>` : ''}
            <span>${mins} min read</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad-sm">
      <div class="main-container relative z-10">
        <div class="grid gap-12 lg:grid-cols-[230px_1fr] xl:grid-cols-[250px_1fr_220px]">
          <aside class="hidden lg:block">
            <nav class="sticky top-28" aria-label="Table of contents">
              <p class="mb-3 text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">On this page</p>
              ${toc.map((t) => `<a href="#${t.id}" class="toc-link" data-toc-link>${esc(t.text)}</a>`).join('\n              ')}
            </nav>
          </aside>

          <article class="min-w-0 max-w-3xl">
            <div class="callout mb-10" style="--accent: ${style.accent}">
              <div class="callout-title">Key takeaways</div>
              <ul class="check-list mt-3" style="--accent: ${style.accent}">${post.takeaways.map((t) => `<li class="text-tagline-2">${t}</li>`).join('')}</ul>
            </div>

            ${postVideo ? `<div class="mb-10"><p class="text-tagline-2 font-semibold text-secondary">Watch the real build, every step on screen (about 1 minute)</p>${postVideo.html}</div>` : ''}

            <div class="prose-ink" data-article>
${html}
            </div>

            ${
              sources.length || extraSources.length
                ? `<div class="mt-14 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.025] p-6">
              <h2 class="text-tagline-2 font-semibold text-secondary">Sources</h2>
              <ol class="mt-4 list-decimal space-y-2 pl-5 text-tagline-3 text-secondary/60 marker:text-secondary/30">
                ${[...sources, ...extraSources]
                  .map((s) => `<li>${s.url ? `<a href="${s.url}" target="_blank" rel="noopener" class="underline decoration-white/20 underline-offset-4 hover:text-primary-600">${esc(s.name)}</a>` : esc(s.name)}${s.year ? `, ${s.year}` : ''}</li>`)
                  .join('\n                ')}
              </ol>
              <p class="mt-4 text-tagline-3 text-secondary/60">Figures are reported as published by each source. Forecasts are the source’s predictions, not guarantees. We review this article regularly; spot something outdated? <a href="mailto:${SITE.email}" class="underline underline-offset-4 hover:text-primary-600">Tell us</a>.</p>
            </div>`
                : ''
            }

            <div class="mt-8 flex flex-col gap-5 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 sm:flex-row sm:items-center">
              <img src="${author.avatar}" alt="${author.name}" width="64" height="64" class="size-16 shrink-0 rounded-2xl object-cover object-top" />
              <div class="flex-1">
                <p class="text-tagline-2 font-semibold text-secondary">Written by ${author.name}, ${author.role}</p>
                <p class="text-tagline-3 mt-1 text-secondary/60">${author.bio}</p>
              </div>
              <a href="/book-meeting.html" class="cta cta-md cta-coral shrink-0">Book a free call${arrow()}</a>
            </div>
          </article>

          <aside class="hidden xl:block">
            <div class="sticky top-28 space-y-3">
              <p class="text-tagline-3 font-semibold tracking-[0.14em] text-secondary/60 uppercase">Related services</p>
              ${post.services
                .map((s) => {
                  const r = findService(s);
                  return `<a href="${serviceUrl(s)}" class="group flex items-start gap-3 rounded-xl border border-secondary/[0.08] bg-secondary/[0.03] p-3 transition hover:border-secondary/20 hover:bg-secondary/[0.06]"><span class="icon-tile size-9 rounded-lg" style="--accent: ${r.accent}">${icon(r.icon, 'size-4')}</span><span class="text-tagline-3 font-medium text-secondary/80 group-hover:text-secondary">${r.name}</span></a>`;
                })
                .join('\n              ')}
            </div>
          </aside>
        </div>
      </div>
    </section>

    ${post.faqs?.length ? faqBlock({ faqs: post.faqs, title: 'Frequently asked <span class="text-gradient-teal">questions</span>', lead: 'Quick answers to the questions this topic raises most often.' }) : ''}

    <section class="section-base section-pad section-seam">
      <div class="main-container relative z-10">
        ${sectionHead({ eyebrowText: 'Keep reading', title: 'Related <span class="text-gradient-teal">articles</span>' })}
        <div class="grid gap-4 md:grid-cols-3">${related.map((p) => postCard(p)).join('')}</div>
        ${
          moreInTopic.length
            ? `<div data-reveal class="mt-10 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 md:p-8">
          <h3 class="text-tagline-1 font-semibold text-secondary">More ${esc(post.category)} guides</h3>
          <ul class="mt-4 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
            ${moreInTopic.map((p) => `<li><a href="/blog/${p.slug}/" class="link-arrow text-tagline-2 font-medium text-secondary/75 hover:text-primary-700">${p.title}</a></li>`).join('\n            ')}
          </ul>
          <a href="/blog/#${topicSlug(post.category)}" class="link-arrow mt-5 text-tagline-2 text-primary-600">All ${esc(post.category)} articles${arrow()}</a>
        </div>`
            : ''
        }
      </div>
    </section>`;

  const title = post.metaTitle ?? `${post.title} | Voxilai`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE.url}${path}#article`,
    headline: plain(post.title),
    description: post.description,
    image: SITE.ogImage,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { '@type': 'Person', name: author.name, jobTitle: author.role, image: `${SITE.url}${author.photo}`, knowsAbout: author.knowsAbout, worksFor: { '@id': ORG_ID }, url: `${SITE.url}/about.html` },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}${path}` },
    articleSection: post.category,
    keywords: post.keywords?.join(', '),
    wordCount: plain(post.body).split(' ').length,
    inLanguage: 'en',
    ...(sources.length ? { citation: sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, ...(s.url ? { url: s.url } : {}) })) } : {}),
  };

  return page({
    path,
    title,
    description: post.description,
    body,
    schema: [article, breadcrumbSchema(crumbs), ...(post.faqs?.length ? [faqSchema(post.faqs)] : []), ...(postVideo ? [postVideo.schema] : [])],
  });
};

export const renderBlogHub = (posts) => {
  const path = '/blog/';
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: path },
  ];
  const sorted = [...posts].sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
  const featured = sorted.filter((p) => p.featured).slice(0, 2);
  const categories = Object.keys(CATEGORY_STYLE);
  const countFor = (c) => sorted.filter((p) => catsOf(p).includes(c)).length;
  const tab = (key, label, n, ic, active = false) =>
    `<button type="button" class="tab-btn inline-flex items-center gap-2${active ? ' is-active' : ''}" data-blog-filter="${key}" aria-pressed="${active}">${ic ? icon(ic, 'size-4') : ''}${label}<span class="text-tagline-3 text-secondary/60">${n}</span></button>`;

  const body = `
    <section class="page-hero">
      <span class="grid-field" aria-hidden="true"></span>
      ${heroDecor()}
      <span class="orb -top-28 left-[12%] size-[400px] animate-drift" style="--orb: #0769b4; --orb-opacity: 0.3" aria-hidden="true"></span>
      <span class="orb top-1/4 -right-20 size-[360px] animate-drift-slow" style="--orb: #0769b4; --orb-opacity: 0.2" aria-hidden="true"></span>
      <div class="main-container relative z-10">
        ${crumbsNav(crumbs)}
        <div class="mx-auto mt-8 max-w-3xl text-center">
          ${eyebrow('Voxilai Blog')}
          <h1 data-reveal class="text-heading-4 sm:text-heading-3 lg:text-heading-2 font-semibold tracking-tight text-secondary">GoHighLevel &amp; AI automation <span class="text-gradient-teal">guides</span></h1>
          <p data-reveal class="text-tagline-1 mx-auto mt-5 max-w-2xl text-secondary/60 md:text-lg">Practical guides on GoHighLevel, AI calling bots (Vapi and Retell AI), chatbots and business automation, written by the team that builds them, with every statistic sourced.</p>
          <div data-reveal class="mt-8 flex flex-wrap justify-center gap-3">
            <span class="pill">${sorted.length} articles</span>
            <span class="pill">${categories.length} topics</span>
            <span class="pill">Sourced statistics</span>
            <a href="/resources/" class="chip-link chip-link--accent"><span>Free tools &amp; checklists</span>${arrow('size-3.5')}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section-soft section-pad-sm">
      <div class="main-container relative z-10">
        <h2 class="text-heading-6 sm:text-heading-5 mb-6 font-semibold tracking-tight text-secondary">Featured guides</h2>
        <div class="grid gap-4 md:grid-cols-2">${featured.map((p) => postCard(p)).join('')}</div>
      </div>
    </section>

    <section class="section-base section-pad-sm section-seam" id="articles">
      <div class="main-container relative z-10" data-blog-filters>
        <h2 class="text-heading-6 sm:text-heading-5 mb-6 text-center font-semibold tracking-tight text-secondary">Browse all articles by topic</h2>
        <div class="mb-8 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Filter articles by topic">
          ${tab('all', 'All articles', sorted.length, '', true)}
          ${categories.map((c) => tab(slugify(c), c, countFor(c), CATEGORY_STYLE[c].icon)).join('\n          ')}
        </div>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">${sorted.map((p) => postCard(p, true)).join('')}</div>
        <div class="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-secondary/[0.08] bg-secondary/[0.03] p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <p class="text-heading-6 font-semibold text-secondary">Ready to stop reading and start automating?</p>
            <p class="text-tagline-2 mt-1.5 text-secondary/60">Book a free 30-minute call. We’ll map your biggest automation gaps and tell you what to build first.</p>
          </div>
          <a href="/book-meeting.html" class="cta cta-md cta-coral shrink-0">Book a free call${arrow()}</a>
        </div>
      </div>
    </section>`;

  const title = 'GoHighLevel & AI Automation Blog | Voxilai';
  const description = 'Free guides on GoHighLevel, AI calling bots (Vapi and Retell AI), chatbots, automation, industry playbooks and lead generation, with sourced statistics.';
  return page({
    path,
    title,
    description,
    body,
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${SITE.url}${path}#blog`,
        name: 'Voxilai Blog',
        url: `${SITE.url}${path}`,
        description,
        publisher: { '@id': ORG_ID },
        blogPost: sorted.map((p) => ({ '@type': 'BlogPosting', headline: plain(p.title), url: `${SITE.url}/blog/${p.slug}/`, datePublished: p.date, dateModified: p.updated ?? p.date })),
      },
      breadcrumbSchema(crumbs),
    ],
  });
};


