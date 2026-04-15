import LessonPage from '../components/LessonPage';

const SECTIONS = [
  {
    heading: 'What are Search Algorithms?',
    paragraphs: [
      'Search algorithms determine which web pages appear in search results and in what order. These algorithms analyze many factors such as relevance, content quality, website authority, and user experience.',
    ],
  },
  {
    heading: 'Ranking of Web Pages',
    paragraphs: [
      'When a user enters a search query, the search engine compares the query with its indexed pages and ranks the most relevant pages at the top of the results.',
    ],
  },
  {
    heading: 'Importance of Algorithms',
    paragraphs: [
      'Search algorithms ensure that users receive accurate, useful, and trustworthy results. They continuously evolve to improve search quality and reduce spam or irrelevant pages.',
    ],
  },
];

export default function Algorithms() {
  return (
    <LessonPage
      topicKey="Search Algorithms"
      title="Search Algorithms"
      videoId="BNHR6IQJGZs"
      sections={SECTIONS}
    />
  );
}
