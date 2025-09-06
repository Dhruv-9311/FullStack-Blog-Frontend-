import React, { useContext, useRef, useState } from 'react'
import { BlogContext } from '../store/BlogContext';

const CommentForm = ({blogId}) => {


  const {updateBlog} = useContext(BlogContext);
  const[commenting,sendingCommenting] = useState(false);

  const usernameRef = useRef(null);
  const contentRef = useRef(null);

  const handleSubmit =(e) => {
    e.preventDefault();
    sendingCommenting(true);
    fetch(`http://localhost:3000/api/blogs/${blogId}/comment`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: usernameRef.current.value,
        content: contentRef.current.value
      }),
    })
    .then(res => res.json())
    .then((resJson) => {
      updateBlog(resJson.blog);
      usernameRef.current.value = "";
      contentRef.current.value = "";
  })
  .finally(()=>{
      sendingCommenting(false);
  })
  }
  return (
    <form action="" className="w-full bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl p-4 md:p-5 shadow-sm" onSubmit={handleSubmit}>
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <input 
          type="text" 
          placeholder='Username' 
          className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
          ref={usernameRef}
        />
        <input 
          type="text" 
          placeholder='Comment' 
          className="flex-[2] px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
          ref={contentRef}
        />
        <button 
          type='submit' 
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow hover:shadow-md hover:from-blue-700 hover:to-indigo-700 transition"
        >
         {commenting ? "Posting..." : "Post Comment"}
        </button>
      </div>
    </form>
  )
}

export default CommentForm;