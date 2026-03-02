import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { HelpCircle, Shield, FileText, Info, Mail, ChevronLeft } from 'lucide-react';

const SupportPage = () => {
    const { type } = useParams();

    const getContent = () => {
        switch (type) {
            case 'about':
                return {
                    icon: Info,
                    title: 'About Crazyy Games',
                    color: 'text-blue',
                    content: (
                        <div className="space-y-6">
                            <p>Welcome to Crazyy Games, the ultimate destination for discovery through play. We are dedicated to bringing you the most exciting, high-quality browser games from creators around the world.</p>
                            <p>Our journey began with a simple observation: the web is full of incredible games, but they are often scattered and difficult to find. We set out to build a portal that not only aggregates the best content but presents it in a premium, high-performance environment that rivals native gaming apps.</p>
                            <p>At Crazyy Games, we believe that fun should be instantaneous. That's why every game on our platform is optimized for zero-friction launch—no downloads, no installations, just pure play. Whether you're into high-octane action, mind-bending puzzles, or social multiplayer experiences, we have something specially curated for you.</p>
                            <p>Our team is composed of passionate gamers and tech enthusiasts who work tirelessly to ensure that our library is constantly updated with fresh, innovative titles. We take pride in supporting independent developers, giving them a platform to reach millions of players worldwide.</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                <div className="p-6 rounded-2xl bg-surface border border-border">
                                    <h3 className="font-[Orbitron] text-sm mb-3 text-white uppercase tracking-widest">Our Vision</h3>
                                    <p className="text-sm opacity-60">To become the universe's #1 gaming hub where crazy meets fun, pushing the boundaries of what browser gaming can achieve.</p>
                                </div>
                                <div className="p-6 rounded-2xl bg-surface border border-border">
                                    <h3 className="font-[Orbitron] text-sm mb-3 text-white uppercase tracking-widest">Our Values</h3>
                                    <p className="text-sm opacity-60">Transparency, Quality, and Pure Excitement. We prioritize user privacy and safety while delivering world-class entertainment.</p>
                                </div>
                            </div>
                            <p className="pt-6 border-t border-border opacity-50 text-sm italic">Join our community today and discover why millions of players choose Crazyy Games for their daily dose of excitement.</p>
                        </div>
                    )
                };
            case 'privacy':
                return {
                    icon: Shield,
                    title: 'Privacy Policy',
                    color: 'text-emerald-500',
                    content: (
                        <div className="space-y-8">
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">1. Introduction</h3>
                                <p className="text-sm opacity-60 leading-loose">As stated in this Privacy Statement, Crazyy Games is principally in charge of gathering and utilizing your Personal Data. We put your privacy first and work hard to keep your data safe by being open and honest about the purposes and methods of our processing.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">2. Automatic Data Logging</h3>
                                <p className="text-sm opacity-60 leading-loose">We obtain and utilize your IP address to administer our website, troubleshoot server problems, and compile demographic data. In addition, we automatically collect click stream data, browser type, and ISP information to better personalize our website to visitors' interests. This automatically gathered data is connected to additional personal data we gather about you.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">3. Data Collection</h3>
                                <p className="text-sm opacity-60 leading-loose">We don't get any user data or information from users directly unless explicitly provided for account management.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">4. Use of Data</h3>
                                <p className="text-sm opacity-60 leading-loose mb-4">Our purposes for collecting and using your data are as follows:</p>
                                <ul className="list-disc list-inside space-y-2 text-sm opacity-60">
                                    <li>To maintain and provide our website.</li>
                                    <li>To supervise your participation in account management and affiliate partner programs.</li>
                                    <li>To communicate with you regarding your account, updates, and inquiries.</li>
                                    <li>Enhancing our website's usability and functionality.</li>
                                    <li>To uphold legal obligations.</li>
                                </ul>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">5. Third Party Sharing</h3>
                                <p className="text-sm opacity-60 leading-loose">We might use third-party payment processors to make transactions and payments on our website easier, even though we don't permit third parties to access or process data directly. To learn more, please review each company's privacy policies.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">6. Data Retention</h3>
                                <p className="text-sm opacity-60 leading-loose">We will retain your information on file for as long as it takes to fulfill your request. If you would like to request that we no longer use your information to provide you with services, please get in touch with us. Your data will be retained on file and used only to satisfy legal obligations, resolve conflicts, and enforce agreements.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">7. Age Restricted Activities</h3>
                                <p className="text-sm opacity-60 leading-loose">Most of the features and activities on CrazyyGames.com are suitable for players of all ages. A few of them require the user to be at least thirteen years old. On these pages, we ask users to indicate their age. Individuals who self-identify as under 13 will be redirected to an age-appropriate experience. We use cookies to store whether or not a user is over 13.</p>
                            </section>
                            <section>
                                <h3 className="text-white font-[Orbitron] text-sm mb-3 uppercase tracking-wider">8. Protective Measures</h3>
                                <p className="text-sm opacity-60 leading-loose mb-4">We have implemented the necessary security measures to prevent unauthorized individuals from accessing, disclosing, altering, or destroying your personal information. However, no internet data transfer or data storage system can guarantee 100% security.</p>
                                <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
                                    <p className="text-xs font-bold text-white uppercase italic">Additional Notes:</p>
                                    <ul className="space-y-2 text-xs opacity-60">
                                        <li>• We do not collect or hold any information about gaming activity.</li>
                                        <li>• There isn't any gambling-related content on this platform.</li>
                                        <li>• All money in our games is virtual and has no real value.</li>
                                        <li>• All games are just meant to be fun; no payment collection tasks required.</li>
                                    </ul>
                                </div>
                            </section>
                        </div>
                    )
                };

            case 'contact':
                return {
                    icon: Mail,
                    title: 'Contact Center',
                    color: 'text-red-500',
                    content: (
                        <div className="space-y-12 text-center md:text-left">
                            <div className="space-y-4">
                                <p>Need help, have suggestions, or want to collaborate? Our support team is here for you 24/7 dedicated to providing the best gaming experience.</p>
                                <div className="flex flex-wrap gap-4">
                                    <div className="px-4 py-2 rounded-full bg-blue/10 border border-blue/20 text-[10px] font-bold text-blue uppercase tracking-widest">Average Response: 24h</div>
                                    <div className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Status: Online</div>
                                </div>
                            </div>

                            <div className="p-10 rounded-3xl bg-surface border border-border inline-block min-w-full md:min-w-[500px]">
                                <h3 className="font-[Orbitron] text-xs font-bold text-white tracking-widest uppercase mb-2">Official Channel</h3>
                                <p className="text-[10px] font-bold text-blue uppercase tracking-[0.2em] mb-4 animate-pulse">Click on email for query</p>
                                <a
                                    href="https://mail.google.com/mail/?view=cm&fs=1&to=help.crazyygame@gmail.com&su=Contact+Request&body=Hello,+I+would+like+to+get+in+touch."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xl md:text-3xl text-blue hover:text-sky transition-all duration-300 font-black block mb-6 break-all"
                                >
                                    help.crazyygame@gmail.com
                                </a>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border">
                                    <div className="space-y-2">
                                        <h4 className="font-[Orbitron] text-[10px] font-black text-white/40 uppercase tracking-widest">Support & Bugs</h4>
                                        <p className="text-sm opacity-60">Report technical issues or account problems. Please include your username and browser info.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="font-[Orbitron] text-[10px] font-black text-white/40 uppercase tracking-widest">Business & Ads</h4>
                                        <p className="text-sm opacity-60">Interested in advertising or partnership? Reach out for our latest media kit and rates.</p>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs opacity-40 italic">Note: For faster resolution, please send your email from the address associated with your account.</p>
                        </div>
                    )
                };
            default:
                return {
                    icon: Info,
                    title: 'Support Center',
                    color: 'text-blue',
                    content: <p>Select a topic from the footer to learn more.</p>
                };
        }
    };

    const data = getContent();
    const Icon = data.icon;

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 md:px-8 ml-0 md:ml-20 transition-all duration-300">
            <div className="max-w-4xl mx-auto">
                {/* Back Link */}
                <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 group">
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-[Orbitron] text-xs font-bold tracking-widest uppercase">Back to Home</span>
                </Link>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 text-center md:text-left">
                    {/* Icon Section */}
                    <div className={`p-8 rounded-[32px] bg-surface border border-border flex-shrink-0 mx-auto md:mx-0`}>
                        <Icon className={`w-12 h-12 md:w-16 md:h-16 ${data.color}`} />
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 w-full">
                        <h1 className="font-[Orbitron] text-2xl md:text-5xl font-black text-white mb-8 tracking-tighter">
                            {data.title.toUpperCase()}
                        </h1>
                        <div className="text-gray-400 font-[Quicksand] leading-loose text-lg">
                            {data.content}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportPage;
