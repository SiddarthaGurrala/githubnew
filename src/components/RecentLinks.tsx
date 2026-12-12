function RecentLinks() {
  return (
    <div className="recent-links">
      <h2>Recent Links</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Original URL</th>
              <th>Short URL</th>
              <th>Clicks</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>example.com/products</td>
              <td className="short-link">short.link/abc12</td>
              <td>128</td>
              <td>
                <button className="copy-btn">Copy</button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>

            <tr>
              <td>example.com/contact</td>
              <td className="short-link">short.link/xyz34</td>
              <td>64</td>
              <td>
                <button className="copy-btn">Copy</button>
                <button className="delete-btn">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentLinks;