import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { enhancedCommunityPosts } from '../data/enhancedMockData';
import { destinations } from '../data/destinations';
import { Heart, MessageCircle, Share2, Bookmark, TrendingUp, MapPin } from 'lucide-react';

export default function CommunityScreen() {
  const trendingDestinations = destinations
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Enhanced Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-bold text-primary mb-4">Community</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Get inspired by real travel stories, tips, and experiences from adventurers around the world
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2">
            {/* Filter Chips */}
            <div className="mb-8 flex flex-wrap gap-2">
              {['All Posts', 'Europe', 'Asia', 'Adventure', 'Budget Travel', 'Photography'].map(
                (filter, index) => (
                  <motion.div
                    key={filter}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Badge
                      variant={filter === 'All Posts' ? 'default' : 'outline'}
                      className={`cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors text-sm py-2 px-4 ${
                        filter === 'All Posts'
                          ? 'bg-primary text-white'
                          : 'bg-white hover:border-accent'
                      }`}
                      style={{ borderRadius: 'var(--radius-pill)' }}
                    >
                      {filter}
                    </Badge>
                  </motion.div>
                )
              )}
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {enhancedCommunityPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-2xl border border-border hover:shadow-lg transition-shadow"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  {/* Post Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-12 h-12 ring-2 ring-accent/20">
                      <AvatarImage src={post.userAvatar} alt={post.userName} />
                      <AvatarFallback>{post.userName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-lg">{post.userName}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(post.createdAt).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <Button variant="ghost" size="icon" className="hover:bg-muted">
                          <Bookmark className="w-5 h-5" />
                        </Button>
                      </div>
                      <Badge
                        variant="secondary"
                        className="mt-2 bg-accent/10 text-accent-foreground border-accent/20"
                        style={{ borderRadius: 'var(--radius-pill)' }}
                      >
                        <MapPin className="w-3 h-3 mr-1" />
                        {post.tripName}
                      </Badge>
                    </div>
                  </div>

                  {/* Post Content */}
                  <p className="text-foreground mb-4 leading-relaxed text-base">{post.content}</p>

                  {/* Post Images */}
                  {post.images && post.images.length > 0 && (
                    <div
                      className={`grid gap-2 mb-4 rounded-xl overflow-hidden ${
                        post.images.length === 1
                          ? 'grid-cols-1'
                          : post.images.length === 2
                          ? 'grid-cols-2'
                          : 'grid-cols-3'
                      }`}
                    >
                      {post.images.map((img, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.05 }}
                          className={`relative overflow-hidden group cursor-pointer ${
                            post.images!.length === 1 ? 'h-96' : 'h-64'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`${post.tripName} - ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 pt-4 border-t border-border">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors group"
                    >
                      <Heart className="w-5 h-5 group-hover:fill-destructive" />
                      <span className="font-medium">{post.likes}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="font-medium">{post.comments}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors ml-auto"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="font-medium">Share</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-8 text-center">
              <Button size="lg" variant="outline" className="px-8">
                Load More Stories
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Trending Destinations Card */}
              <div
                className="bg-card p-6 rounded-2xl border border-border"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  Trending Destinations
                </h3>
                <div className="space-y-4">
                  {trendingDestinations.map((dest, index) => (
                    <motion.div
                      key={dest.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 group cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 font-bold text-primary text-lg">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold group-hover:text-primary transition-colors">
                          {dest.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {dest.visits.toLocaleString()} trips planned
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Popular Tags Card */}
              <div
                className="bg-card p-6 rounded-2xl border border-border"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <h3 className="text-xl font-bold mb-6">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Solo Travel',
                    'Backpacking',
                    'Luxury',
                    'Family',
                    'Digital Nomad',
                    'Foodie',
                    'Photography',
                    'Hiking',
                  ].map((tag, index) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Badge
                        variant="outline"
                        className="cursor-pointer hover:bg-primary hover:text-white hover:border-primary transition-colors"
                        style={{ borderRadius: 'var(--radius-pill)' }}
                      >
                        #{tag}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Share Your Story CTA */}
              <div
                className="bg-gradient-to-br from-primary to-primary/80 p-8 rounded-2xl text-white text-center"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <h3 className="text-2xl font-bold mb-3">Share Your Story</h3>
                <p className="mb-6 opacity-90">
                  Inspire others with your travel experiences
                </p>
                <Button className="bg-accent text-primary hover:bg-accent/90 w-full">
                  Create Post
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
