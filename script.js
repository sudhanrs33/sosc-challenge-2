document.getElementById('search-button').addEventListener('click', fetchContributions);

document.getElementById('all-btn').addEventListener('click', () =>
    filterContributions('all'));

document.getElementById('push-btn').addEventListener('click', () =>
    filterContributions('push'));

document.getElementById('pull-btn').addEventListener('click', () =>
    filterContributions('pull'));

document.getElementById('issue-btn').addEventListener('click', () =>
    filterContributions('issue'));

function fetchContributions() {
    const username = document.getElementById('username-input').value;

    if (!username) {
        alert('Please enter a GitHub username');
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(response => response.json())
        .then(profile => {
            document.getElementById('profile-picture').src = profile.avatar_url;

            document.getElementById('profile-name').textContent =
                profile.name || 'No Name';

            document.getElementById('profile-username').textContent =
                profile.login;

            document.getElementById('profile-username').href =
                `https://github.com/${profile.login}`;

            document.getElementById('profile-username').target = '_blank';

            fetch(`https://api.github.com/users/${username}/events`)
                .then(response => response.json())
                .then(events => {
                    document.getElementById('project-list').innerHTML = '';

                    events.forEach(event => {
                        const eventType = event.type;

                        if (
                            eventType === 'PushEvent' ||
                            eventType === 'PullRequestEvent' ||
                            eventType === 'IssuesEvent'
                        ) {
                            const repo = event.repo.name;
                            const action = event.payload.action || 'Action';

                            const url = eventType === 'PushEvent'
                                ? (event.payload.head
                                    ? `https://github.com/${repo}/commit/${event.payload.head}`
                                    : `https://github.com/${repo}`)
                                : eventType === 'PullRequestEvent'
                                    ? event.payload.pull_request.html_url
                                    : event.payload.issue.html_url;

                            const number = eventType === 'PullRequestEvent'
                                ? event.payload.pull_request.number
                                : eventType === 'IssuesEvent'
                                    ? event.payload.issue.number
                                    : 'N/A';

                            const link = `
                                <a href="${url}" target="_blank">
                                    ${action} ${eventType} #${number} to ${repo}
                                </a>
                            `;

                            const date =
                                new Date(event.created_at).toLocaleString();

                            const eventElement =
                                document.createElement('div');

                            eventElement.className =
                                `card ${eventType.toLowerCase()}`;

                            eventElement.innerHTML = `
                                <h3>${eventType}</h3>
                                ${link}
                                <span>${date}</span>
                            `;

                            document.getElementById('project-list')
                                .appendChild(eventElement);
                        }
                    });
                })
                .catch(error => {
                    console.error('Error fetching events:', error);
                    alert('Error fetching events');
                });
        })
        .catch(error => {
            console.error('Error fetching profile:', error);
            alert('Error fetching profile');
        });
}

function filterContributions(filterType) {
    const eventClasses = {
        push: 'pushevent',
        pull: 'pullrequestevent',
        issue: 'issuesevent'
    };

    const events = document.querySelectorAll('#project-list .card');

    events.forEach(event => {
        if (
            filterType === 'all' ||
            (filterType in eventClasses &&
            event.classList.contains(eventClasses[filterType]))
        ) {
            event.style.display = 'block';
        } else {
            event.style.display = 'none';
        }
    });

    const buttons = document.querySelectorAll('#filters button');

    buttons.forEach(button => {
        if (button.id === filterType + '-btn') {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

}