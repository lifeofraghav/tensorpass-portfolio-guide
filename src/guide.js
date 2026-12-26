// The guide: four tools the visitor's model calls, all run in this page. Three read the case studies. The fourth,
// show_screens, moves the page to the screens an answer is about, so the visitor sees the work and not a description
// of it. On a phone the chat covers the page, so the strip under the question box names the screens and the page goes
// to the first one when the chat closes.

const { person, projects } = JSON.parse(document.getElementById('work-data').textContent);
const chat = document.getElementById('guide');
const shots = new Map(projects.flatMap((p) => p.rows.flat().map((s) => [s.id, { ...s, project: p.name }])));
const narrow = matchMedia('(max-width: 999px)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let waiting = null;

const input = (properties = {}, required = []) => ({ type: 'object', properties, required, additionalProperties: false });
const readOnly = { readOnlyHint: true, openWorldHint: false };

const TOOLS = [
  {
    name: 'list_work',
    description: 'Lists the five projects with a line on each, the role, the year and the result. Start here when the visitor names no project.',
    annotations: readOnly,
    inputSchema: input(),
  },
  {
    name: 'read_project',
    description: 'Reads one case study in full, with the id and the meaning of each of its screens.',
    annotations: readOnly,
    inputSchema: input({ project: { type: 'string', enum: projects.map((p) => p.name) } }, ['project']),
  },
  {
    name: 'show_screens',
    description: 'Moves the page to the first screen given and marks each of them. Takes one to three ids from read_project.',
    annotations: readOnly,
    inputSchema: input({
      screens: { type: 'array', items: { type: 'string', enum: [...shots.keys()] }, minItems: 1, maxItems: 3 },
    }, ['screens']),
  },
  {
    name: 'read_background',
    description: 'Reads Raghav\'s background: experience by year, where he is based, and his contact links.',
    annotations: readOnly,
    inputSchema: input(),
  },
];

function goTo(id) {
  const target = document.getElementById(id);
  target?.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'center' });
}

function mark(ids) {
  for (const old of document.querySelectorAll('.shot.shown')) {
    old.classList.remove('shown');
  }
  for (const id of ids) {
    document.getElementById(id)?.classList.add('shown');
  }
}

const covered = () => narrow.matches && chat.open;

function show(ids) {
  mark(ids);
  fillStrip(ids);
  if (covered()) {
    waiting = ids[0];
  } else {
    goTo(ids[0]);
  }
}

const RUN = {
  list_work: () => projects.map(({ name, line, facts, result }) => ({ project: name, line, facts, result })),
  read_project: ({ project }) => {
    const found = projects.find((p) => p.name === project);
    if (!found) {
      throw new Error(`No project ${project}. The projects are ${projects.map((p) => p.name).join(', ')}.`);
    }
    const { name, line, facts, story, result, unknown, link, rows } = found;
    return { name, line, facts, story, result, unknown, link, screens: rows.flat().map(({ id, say }) => ({ id, shows: say })) };
  },
  show_screens: ({ screens }) => {
    const known = [...new Set(Array.isArray(screens) ? screens : [])].filter((id) => shots.has(id)).slice(0, 3);
    if (!known.length) {
      throw new Error('None of these screens is on the page. Read the project for its screen ids.');
    }
    show(known);
    return { onScreen: known.map((id) => ({ id, project: shots.get(id).project, shows: shots.get(id).say })) };
  },
  read_background: () => person,
};

chat.tools = {
  async listTools() {
    return TOOLS;
  },
  async callTool(name, args) {
    if (!Object.hasOwn(RUN, name)) {
      throw new Error(`Unknown tool ${name}`);
    }
    return JSON.stringify(RUN[name](args ?? {}));
  },
};

// The strip under the question box: the screens the last answer put on the page, as a way back to them once the visitor
// scrolled on. It sits in the element's footer slot, since the released script (0.1.27) has no renderToolResults yet.
const strip = document.createElement('div');
strip.slot = 'footer';
strip.className = 'strip';

function fillStrip(ids) {
  strip.replaceChildren(...ids.map((id) => {
    const { src, caption, project } = shots.get(id);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.shot = id;
    const image = new Image(48, 36);
    image.src = `/media/thumb/${src.replace('/', '-')}`;
    image.alt = '';
    const text = document.createElement('span');
    const name = document.createElement('b');
    name.textContent = project;
    text.append(name, caption);
    button.append(image, text);
    return button;
  }));
  if (!strip.isConnected) {
    chat.append(strip);
  }
}

strip.addEventListener('click', (event) => {
  const id = event.target.closest('button')?.dataset.shot;
  if (!id) {
    return;
  }
  if (covered()) {
    waiting = id;
    chat.hide();
    leave();
  } else {
    goTo(id);
  }
});

// The open chat holds the page's scroll on a phone, and puts back any scroll made before it lets go. So once it closes,
// the page waits for the root's overflow to come back, for a second at most, then goes to the screen.
function whenReleased(run, tries = 60) {
  if (tries > 0 && document.documentElement.style.overflow === 'hidden') {
    requestAnimationFrame(() => whenReleased(run, tries - 1));
  } else {
    requestAnimationFrame(run);
  }
}

chat.addEventListener('aiconnect-toggle', ({ detail }) => {
  if (!detail.open) {
    leave();
  }
});

function leave() {
  if (waiting) {
    const id = waiting;
    waiting = null;
    whenReleased(() => goTo(id));
  }
}

// A column beside the work on a wide screen, and a panel over it on a phone.
function fit() {
  chat.setAttribute('variant', narrow.matches ? 'panel' : 'inline');
  chat.toggleAttribute('hide-launcher', narrow.matches);
}
fit();
narrow.addEventListener('change', fit);
document.getElementById('ask').addEventListener('click', () => chat.show());

// Clips play while they are in view. With reduced motion they wait for the visitor, with controls.
const clips = document.querySelectorAll('.shot video');
if (still.matches) {
  clips.forEach((clip) => { clip.controls = true; });
} else {
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { threshold: 0.35 });
  clips.forEach((clip) => seen.observe(clip));
}
