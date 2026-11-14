import { BLOG_POSTS } from '../../../data/blogPosts';
import BlogPostContent from '../../../components/blog/BlogPostContent';

const SLUG = 'how-to-choose-ecommerce-website-development-company';

export const metadata = {
  title: 'How to Choose an eCommerce Website Development Company | Emperor Smart Solutions',
  description: 'Learn how to choose an ecommerce website development company by comparing platforms, pricing, services, SEO expertise, security, and long-term support.',
  keywords: [
    'ecommerce website development',
    'ecommerce website development company',
    'ecommerce website development services',
    'best ecommerce website development company',
    'ecommerce website development company in India',
    'ecommerce website development company in Ahmedabad'
  ],
  alternates: {
    canonical: 'https://emperorsmartsolutions.com/blog/how-to-choose-ecommerce-website-development-company/',
  }
};

export default function InsightsEcommerceBlogPage() {
  const post = BLOG_POSTS[SLUG];
  return <BlogPostContent post={post} />;
}
