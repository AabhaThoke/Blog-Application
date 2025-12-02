"use client";

import BlogDetail from "@/components/BlogDetail";
import { useEffect, useState } from "react";

export default function BlogDetails({ params }) {
    console.log(params.slug);
    
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null); // New state variable to track the selected blog

  // Fetch blogs from API
  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs/" + params.slug); // Make sure this API route exists
      if (!res.ok) throw new Error("Failed to fetch blogs");

      const data = await res.json();
      setSelectedBlog(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) return <p>Loading blogs...</p>;
  if (error) return <p>Error: {error}</p>;


  return (
    <div className="container">

      {selectedBlog && ( // Pass the selected blog to the BlogDetail component
        <BlogDetail blog={selectedBlog} />
      )}
    </div>
  );
}
