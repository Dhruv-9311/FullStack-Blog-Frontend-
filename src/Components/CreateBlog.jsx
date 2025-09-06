import React, { useContext, useRef, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import { BlogContext } from '../store/BlogContext';

const CreateBlog = () => {
  const titleRef = useRef();
  const contentRef = useRef();
  const authorRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const {addBlog} = useContext(BlogContext);


  const handleCreateBlog = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');
    
    const title = titleRef.current.value;
    const content = contentRef.current.value;
    const author = authorRef.current.value;

    // Basic validation
    if (!title.trim() || !content.trim() || !author.trim()) {
      setMessage('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title, content, author
        }),
      });

      const result = await response.json();
      
      if (response.ok) {
        setMessage('Blog created successfully! 🎉');
       
        titleRef.current.value = "";
        contentRef.current.value = "";
        authorRef.current.value = "";
      } else {
        setMessage('Error creating blog. Please try again.');
      }
    } catch (error) {
      setMessage('Network error. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Share Your Story</h1>
          <p className="text-gray-600 text-lg">Pour your heart out and inspire others with your words</p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleCreateBlog} className="space-y-6">
            {/* Title Input */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Blog Title
              </label>
              <input
                type="text"
                id="title"
                placeholder="Enter your blog title..."
                ref={titleRef}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                required
              />
            </div>

            {/* Content Input */}
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                Blog Content
              </label>
              <textarea
                id="content"
                placeholder="Write your story here..."
                ref={contentRef}
                rows="8"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 resize-vertical"
                required
              />
            </div>

            {/* Author Input */}
            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                Author Name
              </label>
              <input
                type="text"
                id="author"
                placeholder="Your name..."
                ref={authorRef}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                required
              />
            </div>

            {/* Message Display */}
            {message && (
              <div className={`p-4 rounded-lg ${
                message.includes('successfully') 
                  ? 'bg-green-50 text-green-800 border border-green-200' 
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message}
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating...</span>
                  </div>
                ) : (
                  'Create Blog Post'
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">💡 Writing Tips</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Start with a compelling title that grabs attention
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Write from the heart - authenticity resonates with readers
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Break up your content with paragraphs for better readability
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-2">•</span>
              Share personal experiences and insights
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CreateBlog;