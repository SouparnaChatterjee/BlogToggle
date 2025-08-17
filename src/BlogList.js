import React from "react";

function BlogList({ blogs, onSelectBlog }) {
  return (
    <div className="blog-list">
      <h2>Available Blogs</h2>
      <ul>
        {blogs.map(blog => (
          <li key={blog.id} onClick={() => onSelectBlog(blog)}>
            {blog.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogList;
