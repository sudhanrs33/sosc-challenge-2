# GitHub Contribution Tracker

## Problem Statement

Beginners in open-source development often find it difficult to track their contributions across different GitHub repositories. Manually checking each repository can be time-consuming.

## Proposed Solution

GitHub Contribution Tracker is a simple website that allows users to view their recent public GitHub activity by entering their GitHub username. It helps beginners track their contributions in one place.

## Features

- Search using a GitHub username.
- Display GitHub profile picture, name and username.
- View recent public pushes, pull requests and issues.
- Filter contributions by activity type.
- Display contribution dates and times.
- Access contribution details through GitHub links.

## Technologies Used

- HTML
- CSS
- JavaScript
- GitHub REST API

## Installation and Running Instructions

1. Clone the repository.

   ```bash
   git clone https://github.com/sudhanrs33/sosc-challenge-2.git
   ```

2. Open the sosc-challenge-2 folder.
3. Open index.html in a web browser.
4. Ensure you have an active internet connection.

Alternatively, download the repository as a ZIP file, extract it and open index.html.

## How to Use

1. Enter a valid GitHub username.
2. Click the Search button.
3. View the user's profile and recent contributions.
4. Use the All, Pushes, Pull Requests and Issues buttons to filter activities.
5. Click on a contribution link to view its details on GitHub.

## Limitations

- Only publicly available GitHub activity is displayed.
- An internet connection is required.
- GitHub API rate limits may restrict requests.
- The tracker displays recent activity rather than complete lifetime contributions.
- Some error cases and missing activity data may not be handled completely.
