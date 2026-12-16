const express = require("express");
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;
const githubData = {
  user: {
    id: 583231,
    login: "octocat",
    name: "The Octocat",
    avatar_url: "https://githubusercontent.com",
    html_url: "https://github.com",
    bio: "Open-source enthusiast and mascot.",
    company: "@github",
    location: "San Francisco, CA",
    public_repos: 8,
    followers: 14200,
    following: 9,
    created_at: "2011-01-25T18:44:36Z",
  },
  repository: {
    id: 1296269,
    name: "Hello-World",
    full_name: "octocat/Hello-World",
    private: false,
    html_url: "https://github.com",
    description: "My first repository on GitHub!",
    fork: false,
    created_at: "2011-01-26T19:01:12Z",
    updated_at: "2026-12-10T08:15:30Z",
    pushed_at: "2026-12-12T14:22:10Z",
    language: "JavaScript",
    stargazers_count: 2650,
    watchers_count: 2650,
    forks_count: 1980,
    open_issues_count: 42,
    topics: ["javascript", "api", "open-source", "demo"],
    license: {
      key: "mit",
      name: "MIT License",
      spdx_id: "MIT",
    },
  },
  recent_commits: [
    {
      sha: "7fd1a60b01f91b314f59955a4e4d4e80d8edf11d",
      message: "Fix typo in README.md",
      author: {
        name: "The Octocat",
        email: "octocat@github.com",
        date: "2026-12-12T14:22:10Z",
      },
      url: "https://github.com",
    },
  ],
};
app.get("/", (req, res) => {
  res.send("<h1>Hello World<h1>");
});
app.get("/youtube", (req, res) => {
  res.send("Youtube");
});
app.get("/twitter", (req, res) => {
  res.send("twitter");
});
app.get("/github", (req, res) => {
  res.json(githubData);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
