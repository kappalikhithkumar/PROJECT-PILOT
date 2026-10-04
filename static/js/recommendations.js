const optionButtons = document.querySelectorAll('.option-btn');
const batchPanels = document.querySelectorAll('.batch-panel');
const shuffleBtn = document.getElementById('shuffle-btn');
const topProjects = document.getElementById('top-projects');
const recommendationData = document.getElementById('recommendation-data');
const projects = recommendationData ? JSON.parse(recommendationData.textContent) : [];
const likedProjectIds = new Set();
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

    const likeButton = document.createElement('button');
    likeButton.className = 'like-btn';
    likeButton.type = 'button';
    likeButton.dataset.id = project.id;
    card.append(likeButton);
    updateLikeButton(likeButton, likedProjectIds.has(String(project.id)));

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

function updateLikeButton(button, isLiked) {
    button.textContent = isLiked ? '✓ Liked' : '♡ Like this project';
    button.classList.toggle('liked', isLiked);
    button.setAttribute('aria-pressed', String(isLiked));
}

document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('.like-btn');
    if (!button) return;

    const card = button.closest('.project-card');
    if (!card) return;

    const projectId = String(button.dataset.id || card.dataset.id);
    if (likedProjectIds.has(projectId)) {
        likedProjectIds.delete(projectId);
    } else {
        likedProjectIds.add(projectId);
    }

    document.querySelectorAll('.like-btn').forEach((likeButton) => {
        const buttonProjectId = String(likeButton.dataset.id || likeButton.closest('.project-card')?.dataset.id);
        if (buttonProjectId === projectId) {
            updateLikeButton(likeButton, likedProjectIds.has(projectId));
        }
    });

    const isLiked = likedProjectIds.has(projectId);
    const title = card.querySelector('h3')?.textContent || 'This project';

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = isLiked
        ? `${title} added to your favorites.`
        : `${title} removed from your favorites.`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 1800);
});

const initialBatch = 0;
if (optionButtons.length) {
    setActiveBatch(initialBatch);
}
