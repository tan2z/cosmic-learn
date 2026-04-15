import LessonPage from '../components/LessonPage';

const SECTIONS = [
  {
    heading: 'What is Data Indexing?',
    paragraphs: [
      'Data indexing is the process used by search engines to organize the information collected by web crawlers. After websites are scanned, the information is stored in a structured database called an index.',
    ],
  },
  {
    heading: 'How Indexing Works',
    paragraphs: [
      'When a crawler visits a web page, it collects information such as keywords, titles, links, and page content. This information is analyzed and stored in the search engine\'s index so it can be retrieved quickly.',
      'The index acts like a massive digital library that allows search engines to locate the most relevant pages for a user\'s query in milliseconds.',
    ],
  },
  {
    heading: 'Importance of Indexing',
    paragraphs: [
      'Without indexing, search engines would need to scan the entire internet every time someone performs a search. Indexing makes information retrieval extremely fast and efficient.',
    ],
  },
];

export default function Indexing() {
  return (
    <LessonPage
      topicKey="Data Indexing"
      title="Data Indexing"
      videoId="0eKVizvYSUQ"
      sections={SECTIONS}
    />
  );
}
