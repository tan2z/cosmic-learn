import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '80px 20px' }}>
        <div className="gradient-title" style={{ fontSize: 52, letterSpacing: 5, marginBottom: 15 }}>
          CosmicLearn
        </div>
        <p style={{ fontSize: 16, color: '#cbd5f5', marginBottom: 40 }}>
          Navigate the digital universe of search engines
        </p>

        <div className="glass-card" style={{ maxWidth: 820, padding: 40, textAlign: 'left', lineHeight: 1.8 }}>
          <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 26, color: '#38bdf8', marginBottom: 20, letterSpacing: 1 }}>
            Introduction to Search Engines
          </h1>

          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 18, color: '#a5b4fc', marginTop: 20, marginBottom: 10 }}>
            What is a Search Engine?
          </h2>
          <p style={{ fontSize: 14, color: '#e5e7eb' }}>
            A search engine is a powerful software system that helps users discover information across the
            internet. When a user enters a query, the search engine scans billions of web pages stored in
            its database and returns the most relevant results. Popular search engines such as Google, Bing,
            and DuckDuckGo organize the web's massive information and make it easily accessible for
            students, researchers, and everyday users.
          </p>

          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 18, color: '#a5b4fc', marginTop: 20, marginBottom: 10 }}>
            Why Search Engines are Important
          </h2>
          <p style={{ fontSize: 14, color: '#e5e7eb' }}>
            The internet contains an enormous amount of information, and search engines act as navigation
            tools that guide users to the right resources. They analyze keywords, web page relevance, and
            ranking algorithms to deliver useful results in seconds. Without search engines, finding
            information online would be extremely difficult and time-consuming.
          </p>
        </div>
      </div>
    </>
  );
}
