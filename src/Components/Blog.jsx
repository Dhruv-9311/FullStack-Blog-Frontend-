import React, { useContext } from 'react'
import CommentForm from './CommentForm';
import formatDate from '../util/dateUtil';
import { BlogContext } from '../store/BlogContext';


const Blog = ({blog}) => {

  const {updateBlog} = useContext(BlogContext);
  const {deleteBlog} = useContext(BlogContext);

  const handleLike = () => {
    fetch(`http://localhost:3000/api/blogs/${blog._id}/like`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    .then(res => res.json())
    .then((resJson) => {
      updateBlog(resJson.blog);
  });
}

  const handleDelete = () => {
    fetch(`http://localhost:3000/api/blogs/${blog._id}`, {
      method: 'DELETE',
      
    })
    .then(res => res.json())
    .then(() => {
      deleteBlog(blog._id);
  });

  }
  return (
    <div className='bg-white rounded-2xl shadow-lg m-4 p-6 md:p-8 border border-gray-100'>
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">{blog.title}</h1>
        <div className="mt-2 text-sm text-gray-500">
          <span>Written by </span>
          <span className="font-medium text-gray-700">{blog.author}</span>
          <span> • </span>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Content */}
      <div className="prose max-w-none text-gray-800">
        <p className="whitespace-pre-line leading-relaxed">{blog.content}</p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center gap-3">
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700 transition" onClick={handleLike}>Like</button>
        <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition" onClick={handleDelete}>Delete</button>
        <span className="ml-auto text-sm text-gray-600">{blog.like} likes</span>
      </div>

      <div className='text-sm text-gray-500 mb-6'>Written on {formatDate(blog.createdAt)}</div>

      {/* Comments Section */}
      
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Comments</h3>
        <CommentForm blogId={blog._id}/>

        <div className="mt-4 space-y-3">
          {blog.comments && blog.comments.length > 0 ? (
            blog.comments.map((comment) => (
              <div key={comment.id} className="rounded-lg border border-gray-200 p-3">
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium text-gray-800">{comment.username}</div>
                  <span className='text-xs font-semibold text-gray-500'>• {formatDate(comment.createdAt)}</span>
                </div>
                <div className="text-sm text-gray-600">{comment.content}</div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No comments yet. Be the first to comment!</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Blog;