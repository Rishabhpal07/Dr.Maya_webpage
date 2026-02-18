import React from 'react'
import BlogPage from '../components/blogs/Hero'
import BlogGrid from '../components/blogs/BlogGrid'
import SubscribeSection from '../components/blogs/SubscribeSection'
import Header from '../components/Header'

function page() {
  return (
    <div>
      <Header variant="blog" />
      <BlogPage/>
      <BlogGrid/>
      <SubscribeSection/>
    </div>
  )
}

export default page
