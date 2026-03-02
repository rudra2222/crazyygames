import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchBlogById, fetchBlogs } from '../services/api';
import { ChevronLeft, Calendar, User, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [moreBlogs, setMoreBlogs] = useState([]);

    useEffect(() => {
        const getBlog = async () => {
            try {
                setLoading(true);
                const data = await fetchBlogById(id);
                setBlog(data);

                const all = await fetchBlogs();
                setMoreBlogs(all.filter(b => b._id !== id).slice(0, 4));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        getBlog();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return <div className="pt-32 text-center text-white">Loading blog...</div>;
    if (!blog) return <div className="pt-32 text-center text-white">Blog not found</div>;

    return (
        <main className="pt-24 pb-20 px-4 md:px-8 ml-0 md:ml-20">
            <div className="max-w-6xl mx-auto overflow-hidden">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted hover:text-blue mb-8 transition-colors uppercase text-xs font-bold tracking-widest"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="break-words"
                >
                    <div className="aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden border border-border mb-8">
                        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex flex-wrap gap-4 md:gap-6 mb-6 text-muted font-bold text-[10px] md:text-xs uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-blue" />
                            {new Date(blog.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-blue" />
                            {blog.author}
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-[Orbitron] font-black text-white mb-8 md:mb-10 leading-tight break-words">
                        {blog.title}
                    </h1>

                    <div className="prose prose-invert max-w-none text-muted-50 leading-relaxed text-sm md:text-lg whitespace-pre-wrap break-words">
                        {blog.content}
                    </div>

                    <div className="mt-20 pt-10 border-t border-border">
                        <h2 className="text-2xl font-[Orbitron] font-bold text-white mb-10">Read More News</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {moreBlogs.map(b => (
                                <Link
                                    key={b._id}
                                    to={`/blog/${b._id}`}
                                    className="group flex flex-col gap-4"
                                >
                                    <div className="aspect-video rounded-2xl overflow-hidden border border-border">
                                        <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                    </div>
                                    <h3 className="text-white font-bold group-hover:text-blue transition-colors truncate">
                                        {b.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
};

export default BlogPage;
