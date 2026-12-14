import { projects } from '../data/projects';

export function fetchProjects() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(projects), 500);
  });
}
