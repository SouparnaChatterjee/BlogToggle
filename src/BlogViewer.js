import React from "react";

function BlogViewer({ blog }) {
  return (
    <div className="blog-viewer">
      {blog ? (
        <>
          <h2>{blog.title}</h2>
          <p>{blog.content}</p>
        </>
      ) : (
        <p>Select a blog to read</p>
      )}
    </div>
  );
}

export default BlogViewer;
