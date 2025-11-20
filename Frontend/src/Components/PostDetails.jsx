import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/posts/${id}`);
        if (!res.ok) throw new Error(`Failed to get post`);

        const data = await res.json();
        setPost(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Loading Post....</p>;
  if (error) {
    return <p className="text-center mt-20 text-red-600">Error: {error}</p>;
  }

  if (!post)
    return <p className="text-center mt-20 text-gray-500">Post not found</p>;
  return (
    <div className="max-w-3xl mx-auto mt-20 p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 whitespace-pre-line">{post.content}</p>

      <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
};

export default PostDetails;
