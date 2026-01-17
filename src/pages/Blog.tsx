import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, User, ArrowRight, Heart, Share2 } from 'lucide-react';

const Blog = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [featuredRef, featuredInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [blogsRef, blogsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const blogPosts = [
    {
      id: 1,
      title: "The Ultimate Guide to Choosing the Right Cooking Oil for Your Health",
      excerpt: "Discover how different cooking oils impact your health and learn which Mirai oil varieties are perfect for various cooking methods. From heart-healthy options to high-temperature cooking solutions.",
      content: "Choosing the right cooking oil is crucial for maintaining good health and achieving the perfect taste in your dishes. With so many options available, it can be overwhelming to decide which oil to use for different cooking methods...",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Dr. Nutritionist",
      date: "January 15, 2024",
      readTime: "8 min read",
      category: "Health & Nutrition",
      tags: ["Health", "Cooking Tips", "Nutrition"]
    },
    {
      id: 2,
      title: "Sunflower Oil vs Other Cooking Oils: A Comprehensive Comparison",
      excerpt: "Explore the benefits of sunflower oil compared to other popular cooking oils. Learn why Mirai's refined sunflower oil stands out in terms of nutrition, taste, and cooking versatility.",
      content: "Sunflower oil has gained popularity among health-conscious consumers and professional chefs alike. But how does it compare to other cooking oils in terms of nutritional value, cooking properties, and overall health benefits?",
      image: "https://images.unsplash.com/photo-1628191081676-8f40d4ce6c44?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Chef Priya Sharma",
      date: "January 10, 2024",
      readTime: "6 min read",
      category: "Product Comparison",
      tags: ["Sunflower Oil", "Comparison", "Cooking"]
    },
    {
      id: 3,
      title: "5 Signs You're Using Low-Quality Cooking Oil (And How to Avoid It)",
      excerpt: "Learn to identify poor-quality cooking oils that could be harming your health and affecting your food's taste. Discover why investing in premium oils like Mirai makes a difference.",
      content: "Not all cooking oils are created equal. Using low-quality oil can not only ruin the taste of your food but also pose serious health risks. Here are the warning signs to watch out for...",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Food Safety Expert",
      date: "January 5, 2024",
      readTime: "5 min read",
      category: "Food Safety",
      tags: ["Quality", "Food Safety", "Tips"]
    },
    {
      id: 4,
      title: "The Science Behind Oil Refining: Why Mirai's Process Makes a Difference",
      excerpt: "Take a deep dive into the oil refining process and understand how Mirai's advanced techniques ensure superior quality, longer shelf life, and better nutritional retention in every bottle.",
      content: "The journey from raw seeds to the refined oil in your kitchen involves sophisticated processes that directly impact the final product's quality, taste, and nutritional value...",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Technical Team",
      date: "December 28, 2023",
      readTime: "10 min read",
      category: "Manufacturing",
      tags: ["Technology", "Quality", "Process"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Mirai Oil Blog
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Expert insights on cooking oils, health benefits, and culinary excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={featuredRef}
            initial={{ opacity: 0, y: 20 }}
            animate={featuredInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-lg shadow-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Featured
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-4 text-sm text-gray-500">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full mr-3">
                    {blogPosts[0].category}
                  </span>
                  <Calendar className="w-4 h-4 mr-1" />
                  {blogPosts[0].date}
                  <span className="mx-2">•</span>
                  {blogPosts[0].readTime}
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <span className="text-gray-600">{blogPosts[0].author}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 flex items-center"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={blogsRef}
            initial={{ opacity: 0, y: 20 }}
            animate={blogsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest Articles
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest insights on cooking oils, health benefits, and culinary tips
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={blogsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-2 py-1 rounded-full text-xs font-semibold text-gray-800">
                    {post.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-3 text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.date}
                    <span className="mx-2">•</span>
                    {post.readTime}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-blue-500 transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-4 bg-gray-100 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
                  >
                    Read Full Article
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={blogsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Our Latest Posts
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get expert cooking tips, health insights, and exclusive recipes delivered to your inbox
            </p>
            <div className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-l-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-800 px-6 py-3 rounded-r-md hover:bg-green-900 transition-colors duration-200"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;