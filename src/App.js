import React, { useState } from "react";
import BlogList from "./BlogList";
import BlogViewer from "./BlogViewer";
import "./App.css";

function App() {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    { id: 1, title: "React Basics", content: "Learn about components, props, and state in React." },
    { id: 2, title: "Advanced React", content: "Explore hooks, context API, and performance optimization." },
    { id: 3, title: "Styling in React", content: "CSS modules, styled-components, and Tailwind CSS." }
  ];

  return (
    <div className="app-container">
      <BlogList blogs={blogs} onSelectBlog={setSelectedBlog} />
      <BlogViewer blog={selectedBlog} />
    </div>
  );
}

export default App;
