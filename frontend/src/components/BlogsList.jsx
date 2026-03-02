import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchBlogs } from '../services/api';
import { ChevronLeft, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogsList = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const getBlogs = async () => {
            try {
                const data = await fetchBlogs();
                setBlogs(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getBlogs();
        window.scrollTo(0, 0);
    }, []);

    if (loading) return <div className="pt-32 text-center text-white">Loading blogs...</div>;

    return (
        <main className="pt-24 pb-20 px-4 md:px-8 ml-0 md:ml-20">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 md:mb-16">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-muted hover:text-blue mb-8 transition-colors uppercase text-xs font-bold tracking-widest"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to Home
                    </button>
                    <h1 className="text-4xl md:text-7xl font-[Orbitron] font-black text-white tracking-tighter mb-4 break-words">
                        CRAZYY <span className="text-blue">BLOGS</span>
                    </h1>
                    <p className="text-muted text-sm md:text-lg font-medium max-w-2xl leading-relaxed font-[Quicksand] break-words">
                        Join the galaxy's wildest community. Get the latest updates, game reviews, and developer insights directly from the source.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link to={`/blog/${blog._id}`} className="group block h-full">
                                <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden border border-border mb-6">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-blue/20 transition-colors duration-500" />
                                </div>
                                <div className="flex items-center gap-3 mb-4">
                                    <Calendar className="w-4 h-4 text-blue" />
                                    <span className="text-[10px] uppercase font-bold text-muted tracking-widest">
                                        {new Date(blog.date).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-[Orbitron] font-black text-white group-hover:text-blue transition-colors leading-tight line-clamp-2 uppercase mb-4">
                                    {blog.title}
                                </h3>
                                <p className="text-muted text-sm line-clamp-3 mb-6 font-medium leading-relaxed font-[Quicksand]">
                                    {blog.content.substring(0, 150)}...
                                </p>
                                <span className="inline-flex items-center gap-2 text-blue text-[10px] font-black uppercase tracking-[2px] group-hover:gap-4 transition-all">
                                    Read Article <ArrowRight className="w-3 h-3" />
                                </span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default BlogsList;
