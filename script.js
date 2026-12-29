document.addEventListener("DOMContentLoaded", function() {
    document.getElementById('search-button').addEventListener('click', function() {
        const username = document.getElementById('username-input').value.trim();
        document.getElementById('project-list').innerHTML = '';

        if (username) {
            fetch(`https://api.github.com/users/${username}/events`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok ' + response.statusText);
                    }
                    return response.json();
                })
                .then(events => {
                    if (events.length === 0) {
                        document.getElementById('project-list').innerHTML =
                            '<p>No activity found for this username.</p>';
                    } else {
                        const activities = events.filter(event =>
                            event.type === 'PullRequestEvent' ||
                            event.type === 'IssuesEvent' ||
                            event.type === 'PushEvent'
                        );

                        if (activities.length === 0) {
                            document.getElementById('project-list').innerHTML =
                                '<p>No relevant public activity found for this username.</p>';
                        } else {
                            activities.forEach(activity => {
                                displayActivity(activity,
                                    document.getElementById('project-list'));
                            });
                        }
                    }
                })
                .catch(error => {
                    document.getElementById('project-list').innerHTML =
                        '<p>Error fetching data: ' + error.message + '</p>';
                });
        } else {
            document.getElementById('project-list').innerHTML =
                '<p>Please enter a GitHub username.</p>';
        }
    });

    function displayActivity(activity, displayArea) {
        const activityDiv = document.createElement('div');
        activityDiv.className = 'activity';

        const typeElement = document.createElement('h2');
        typeElement.textContent = activity.type;
        activityDiv.appendChild(typeElement);

        const repoElement = document.createElement('p');
        repoElement.textContent = 'Repository: ' + activity.repo.name;
        activityDiv.appendChild(repoElement);

        const descriptionElement = document.createElement('p');
        descriptionElement.textContent = 'Description: ' +
            (activity.payload.description || 'No description available');
        activityDiv.appendChild(descriptionElement);

        const actionElement = document.createElement('p');
        actionElement.textContent = 'Action: ' + activity.payload.action;
        activityDiv.appendChild(actionElement);

        if (activity.type === 'PullRequestEvent') {
            const pullRequestUrl =
                `https://github.com/${activity.repo.name}/pull/${activity.payload.pull_request.number}`;

            const pullRequestLink = document.createElement('a');
            pullRequestLink.href = pullRequestUrl;
            pullRequestLink.textContent = 'View Pull Request';
            activityDiv.appendChild(pullRequestLink);
        }

        if (activity.type === 'IssuesEvent') {
            const issueUrl =
                `https://github.com/${activity.repo.full_name}/issues/${activity.payload.issue.number}`;

            const issueLink = document.createElement('a');
            issueLink.href = issueUrl;
            issueLink.textContent = 'View Issue';
            activityDiv.appendChild(issueLink);
        }

       if (activity.type === 'PushEvent') {
    const commitUrl = `https://github.com/${activity.repo.name}/commit/${activity.payload.head 
|| activity.repo.name}`;
    const commitLink = document.createElement('a');
    commitLink.href = commitUrl;
    commitLink.textContent = 'View Commit';
    activityDiv.appendChild(commitLink);
}

        displayArea.appendChild(activityDiv);
    }
});