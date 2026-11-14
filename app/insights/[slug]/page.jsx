import { BLOG_POSTS } from '../../../data/blogPosts';
import BlogPostContent from '../../../components/blog/BlogPostContent';
import { notFound, redirect } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(BLOG_POSTS).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  if (!post) {
    return {
      title: 'Article Not Found | Emperor Smart Solutions',
    };
  }

  return {
    title: `${post.title} | Emperor Smart Solutions`,
    description: post.excerpt,
    alternates: {
      canonical: `https://emperorsmartsolutions.com/blog/${post.slug}`,
    }
  };
}

export default async function InsightPostPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS[slug];

  if (!post) {
    notFound();
  }

  return <BlogPostContent post={post} />;
}
