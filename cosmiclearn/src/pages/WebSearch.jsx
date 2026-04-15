import LessonPage from '../components/LessonPage';

const SECTIONS = [
  {
    heading: 'Understanding Web Search',
    paragraphs: [
      'Web search is the process of finding information on the internet using search engines such as Google, Bing, or DuckDuckGo. Users enter keywords or phrases into the search bar, and the search engine returns a list of web pages related to that query.',
    ],
  },
  {
    heading: 'How Web Search Works',
    paragraphs: [
      'Search engines use automated programs called crawlers or spiders to scan websites across the internet. These crawlers collect information about web pages and store it in large databases called indexes.',
      'When a user performs a search, the search engine quickly analyzes its index and uses ranking algorithms to determine which pages are most relevant to the query. The results are then displayed to the user in a ranked list.',
    ],
  },
  {
    heading: 'Why Web Search is Important',
    paragraphs: [
      'Web search allows users to access vast amounts of information within seconds. It helps students, researchers, and professionals quickly find reliable resources, articles, videos, and websites related to their topics of interest.',
    ],
  },
];

export default function WebSearch() {
  return (
    <LessonPage
      topicKey="Web Search"
      title="Web Search"
      videoId="BNHR6IQJGZs"
      sections={SECTIONS}
    />
  );
}
