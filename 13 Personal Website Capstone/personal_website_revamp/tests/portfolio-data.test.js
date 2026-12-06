import test from "node:test";
import assert from "node:assert/strict";
import { portfolioData } from "../src/data/portfolio-data.js";

test("required personal information is present", () => {
  assert.equal(portfolioData.personal.name, "Nasywa Azizah");
  assert.match(portfolioData.personal.email, /^[^@]+@[^@]+\.[^@]+$/);
  assert.match(portfolioData.personal.github, /^https:\/\/github\.com\//);
});

test("every content collection has entries", () => {
  for (const key of ["skills", "education", "experiences", "projects", "socialLinks"]) {
    assert.ok(portfolioData[key].length > 0, `${key} should not be empty`);
  }
});

test("unfinished projects remain clearly identified", () => {
  const unfinishedProjects = portfolioData.projects.filter((project) => !project.sourceUrl || !project.liveUrl);
  assert.ok(unfinishedProjects.length > 0);
  unfinishedProjects.forEach((project) => assert.ok(project.placeholder));
});
