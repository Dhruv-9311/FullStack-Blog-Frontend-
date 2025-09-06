import React, { children, use, useContext, useEffect,useState } from 'react'
import { BlogContext } from '../store/BlogContext'

const BlogLoader = ({children}) => {

  const {setBlogs} = useContext(BlogContext);
  const [isLoading,setIsLoading]=useState(true);
  const [error,setError]=useState(false);

  

  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:3000/api/blogs")
    .then((res) => res.json())
    .then((resJson) => {
      setBlogs(resJson.blogs);
    })
    .catch((err) => {
      setError(true);
    })
    .finally(() => {
      setIsLoading(false);
    })
  },[])
  return (
    <>
    {isLoading && (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-center mb-6">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mr-3"></div>
          <span className="text-gray-700 font-medium">Loading blogs...</span>
        </div>
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          <div className="h-24 bg-gray-200 rounded"></div>
          <div className="h-24 bg-gray-200 rounded"></div>
        </div>
      </div>
    )}
    {error && (
      <div className="max-w-3xl mx-auto p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
          <h2 className="font-semibold mb-1">Error loading blogs</h2>
          <p className="text-sm">Please try again later.</p>
        </div>
      </div>
    )}
    {!isLoading && !error && children}
    
    </>
    
  )
}

export default BlogLoader;