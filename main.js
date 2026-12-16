document.addEventListener('DOMContentLoaded', () => {
    console.log('[info] DOM fully loaded and parsed');
    async function loadPastProjects() {
        const response = await fetch("./projects.json");
        const projects = await response.json();

        projects.forEach(createPastProjectCard);
    }

    loadPastProjects();
});

function createPastProjectCard(project) {
    const card = document.createElement('article');
    card.classList.add('project-card');

    const thumbnail = document.createElement('img');
    thumbnail.classList.add('project-thumbnail');
    thumbnail.src = project.thumbnail;
    thumbnail.alt = project.title;
    card.appendChild(thumbnail);

    const info = document.createElement('div');
    info.classList.add('project-info');
    card.appendChild(info);

    const description = document.createElement('div');
    description.classList.add('project-description');
    info.appendChild(description);

    const title = document.createElement('h3');
    title.textContent = project.title;
    description.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.textContent = project.subtitle;
    description.appendChild(subtitle);

    const detailsButton = document.createElement('button');
    detailsButton.classList.add('details-button');
    detailsButton.textContent = 'details';
    info.appendChild(detailsButton);

    detailsButton.addEventListener('click', () => {
        window.location.href = project.details
    });

    document.getElementById('project-list').appendChild(card);
}