import catalog from "./catalog.json";

export const sections = catalog;
export const sourceUrl = "https://protocol-explorer-alpha.vercel.app/";
export const atlasMapId = "protocol-map";
export const atlasMapPath = `/#${atlasMapId}`;

export function sectionPath(section) {
  return `/atlas/${section.id}`;
}

export function topicPath(section, topic) {
  return `${sectionPath(section)}/${topic.id}`;
}

const topicLinks = new Map(
  sections.flatMap((section) => section.topics.map((topic) => [topic.name, topicPath(section, topic)])),
);

export function topicPathByName(name) {
  return topicLinks.get(name);
}

function normalize(text) {
  return text.toLocaleLowerCase("ru").replaceAll("ё", "е");
}

export function filterTopics(topics, query) {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return topics.filter(({ name, description }) => {
    const text = normalize(`${name} ${description}`);
    return words.every((word) => text.includes(word));
  });
}
