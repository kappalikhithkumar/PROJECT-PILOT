const optionButtons = document.querySelectorAll('.option-btn');
const batchPanels = document.querySelectorAll('.batch-panel');
const shuffleBtn = document.getElementById('shuffle-btn');
const topProjects = document.getElementById('top-projects');
const recommendationData = document.getElementById('recommendation-data');
const detailsDialog = document.getElementById('project-details-dialog');
const detailsContent = document.getElementById('project-details-content');
const projects = recommendationData ? JSON.parse(recommendationData.textContent) : [];
let recommendationOffset = 0;

function setActiveBatch(targetIndex) {
    optionButtons.forEach((btn) => {
        const isActive = Number(btn.dataset.batch) === targetIndex;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    batchPanels.forEach((panel) => {
        const isActive = Number(panel.dataset.batch) === targetIndex;
        panel.classList.toggle('active', isActive);
    });
}

optionButtons.forEach((button) => {
    button.addEventListener('click', () => {
        setActiveBatch(Number(button.dataset.batch));
    });
});

function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'project-card featured';
    card.dataset.id = project.id;
    card.style.setProperty('--accent', project.accent);

    const header = document.createElement('div');
    header.className = 'project-header';
    header.append(
        createTextElement('span', 'project-tag', project.badge),
        createTextElement('span', 'project-score', `${project.match_score}% fit`)
    );

    card.append(
        header,
        createTextElement('p', 'project-category', project.category),
        createTextElement('h3', '', project.title),
        createTextElement('p', 'project-desc', project.description)
    );

    const metadata = document.createElement('div');
    metadata.className = 'meta-row';
    metadata.append(
        createTextElement('span', '', `Difficulty: ${project.difficulty}`),
        createTextElement('span', '', `${project.duration} weeks`)
    );
    card.append(metadata);

    const skillTags = document.createElement('div');
    skillTags.className = 'tag-row';
    project.skills.slice(0, 4).forEach((skill) => {
        skillTags.append(createTextElement('span', '', skill));
    });
    card.append(skillTags);

    const detailsButton = document.createElement('button');
    detailsButton.className = 'details-btn';
    detailsButton.type = 'button';
    detailsButton.dataset.id = project.id;
    detailsButton.setAttribute('aria-haspopup', 'dialog');
    detailsButton.textContent = 'View details';
    card.append(detailsButton);

    return card;
}

function renderTopRecommendations() {
    if (!topProjects || projects.length === 0) return;

    const selectedProjects = Array.from(
        { length: Math.min(3, projects.length) },
        (_, index) => projects[(recommendationOffset + index) % projects.length]
    );

    topProjects.replaceChildren(...selectedProjects.map(createProjectCard));
}

if (shuffleBtn && topProjects && projects.length > 0) {
    shuffleBtn.addEventListener('click', () => {
        recommendationOffset = (recommendationOffset + 3) % projects.length;
        shuffleBtn.classList.add('is-refreshing');
        renderTopRecommendations();
        window.setTimeout(() => shuffleBtn.classList.remove('is-refreshing'), 420);
    });
}

document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('.details-btn');
    if (!button || !detailsDialog || !detailsContent) return;

    const project = projects.find((item) => String(item.id) === button.dataset.id);
    if (!project) return;

    showProjectDetails(project);
});

function showProjectDetails(project) {
    detailsContent.replaceChildren();

    const title = createTextElement('h2', '', project.title);
    title.id = 'details-title';
    detailsContent.append(
        title,
        createTextElement('p', 'details-description', project.description)
    );

    const facts = document.createElement('div');
    facts.className = 'details-facts';
    [
        ['Time', `${project.duration} weeks`],
        ['Team size', project.team_size],
        ['Difficulty', project.difficulty],
        ['Domain', project.domain]
    ].forEach(([label, value]) => {
        const fact = document.createElement('div');
        fact.className = 'details-fact';
        fact.append(
            createTextElement('span', 'details-fact-label', label),
            createTextElement('strong', '', value)
        );
        facts.append(fact);
    });
    detailsContent.append(facts);

    const skillsSection = document.createElement('section');
    skillsSection.className = 'details-section';
    skillsSection.append(createTextElement('h3', '', 'Skills you will use'));
    const skills = document.createElement('div');
    skills.className = 'tag-row details-skill-tags';
    project.skills.forEach((skill) => {
        skills.append(createTextElement('span', '', skill));
    });
    skillsSection.append(skills);
    detailsContent.append(skillsSection);

    const stepsSection = document.createElement('section');
    stepsSection.className = 'details-section';
    stepsSection.append(createTextElement('h3', '', 'How to build it'));
    const steps = document.createElement('ol');
    steps.className = 'implementation-steps';
    const implementationSteps = project.implementation_steps || [
        `Define the users, their needs, and the key features for ${project.title}.`,
        `Plan the screens, data, and system components using ${project.skills.slice(0, 3).join(', ')}.`,
        `Build a small working version that addresses the problem: ${project.description}`,
        'Test the main user flows, fix issues, and refine the experience using feedback.',
        'Deploy the finished project and document how to run and maintain it.'
    ];
    implementationSteps.forEach((step) => {
        steps.append(createTextElement('li', '', step));
    });
    stepsSection.append(steps);
    detailsContent.append(stepsSection);

    detailsDialog.showModal();
}

const closeDetailsButton = document.querySelector('.details-close');
if (detailsDialog && closeDetailsButton) {
    closeDetailsButton.addEventListener('click', () => detailsDialog.close());
    detailsDialog.addEventListener('click', (event) => {
        if (event.target === detailsDialog) detailsDialog.close();
    });
}

const initialBatch = 0;
if (optionButtons.length) {
    setActiveBatch(initialBatch);
}
