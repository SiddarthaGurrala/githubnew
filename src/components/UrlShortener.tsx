import { useState } from "react";

function UrlShortener() {
  const [longUrl, setLongUrl] = useState("");

  return (
    <div className="shortener-card">
      <h2>Create a short link</h2>
      <p>Enter your long URL below.</p>

      <div className="url-input-group">
        <input
          type="url"
          placeholder="https://example.com/your-long-url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />

        <button className="shorten-btn">
          Shorten URL
        </button>
      </div>
    </div>
  );
}

export default UrlShortener;