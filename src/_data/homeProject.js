// The project shown on the site's main page (/), chosen by "home" in
// src/_data/site.json. null when that project has no generated data yet.
const projects = require("./projects.js");
const site = require("./site.json");

module.exports = function () {
  return projects().find((project) => project.slug === site.home) || null;
};
