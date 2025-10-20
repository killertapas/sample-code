// Lightweight mock API helper. Replace fetches with real endpoints when available.
export async function fetchContinueLearning() {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 700));
  return {
    lessonId: 'lesson_123',
    courseTitle: 'React Hooks Deep Dive',
    progress: 42,
    lastWatched: '2025-10-18T14:32:00Z',
    nextLessonPath: '/courses/react-hooks/lessons/lesson_124',
    message: "You're doing great! Keep the momentum going."
  };
}

export async function fetchMyTraining() {
  await new Promise((r) => setTimeout(r, 800));
  return {
    summary: {
      total: 8,
      completed: 3,
      overallProgress: 56,
      skillLevel: 'Intermediate'
    },
    trainings: [
      { id: 't1', title: 'React Hooks Deep Dive', progress: 42, status: 'active' },
      { id: 't2', title: 'TypeScript for React', progress: 100, status: 'completed' },
      { id: 't3', title: 'GraphQL Fundamentals', progress: 20, status: 'active' }
    ]
  };
}

export async function fetchMyFavouriteChannels() {
  await new Promise((r) => setTimeout(r, 600));
  return {
    total: 2,
    channels: [
      { id: 'c1', name: 'Frontend Masters', topic: 'Frontend', description: 'Advanced frontend courses', thumbnail: 'https://via.placeholder.com/80' },
      { id: 'c2', name: 'Academind', topic: 'Fullstack', description: 'Clear explanations', thumbnail: 'https://via.placeholder.com/80' }
    ]
  };
}

export async function fetchBasedOnInternet(query = '') {
  await new Promise((r) => setTimeout(r, 900));
  return {
    results: [
      { id: 'r1', title: 'Understanding Closures', summary: 'A gentle explanation about closures in JS', source: 'Medium', url: 'https://example.com/closures', thumbnail: 'https://via.placeholder.com/160' },
      { id: 'r2', title: 'React Suspense in Practice', summary: 'Using Suspense for data fetching', source: 'YouTube', url: 'https://youtube.com/watch?v=abc', thumbnail: 'https://via.placeholder.com/160' }
    ]
  };
}
