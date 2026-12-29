import level1 from "./level1.js";
import level2 from "./level2.js";
import level3 from "./level3.js";
import level4 from "./level4.js";

export const LEVELS = [level1, level2, level3, level4];

export const LESSONS = LEVELS.flatMap((level) =>
  level.topics.flatMap((topic) =>
    topic.lessons.map((lesson, index) => ({
      ...lesson,
      levelId: level.id,
      levelTitle: level.title,
      topicId: topic.id,
      topicTitle: topic.title,
      order: index,
    }))
  )
);

export const LESSON_COUNT = LESSONS.length;

export const LESSON_BY_ID = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

export function lessonsOfTopic(topicId) {
  return LESSONS.filter((lesson) => lesson.topicId === topicId);
}
