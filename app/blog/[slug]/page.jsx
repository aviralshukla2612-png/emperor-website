import { BLOG_POSTS } from '../../../data/blogPosts';
import BlogPostContent from '../../../components/blog/BlogPostContent';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

async function getPost(slug) {
  try {
    const apiUrl = process.env.INTERNAL_API_URL || 'http://localhost:4000/api/v1';
    const res = await fetch(`${apiUrl}/public/blog/${slug}`, { next: { revalidate: 60 } });
    if (res.ok) {
      const data = await res.json();
      const localPost = BLOG_POSTS[slug] || {};
      return {
        ...localPost,
        ...data,
        author: data.authorName || localPost.author || 'Emperor Smart Solutions',
        date: data.publishedAt
          ? new Date(data.publishedAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })
          : localPost.date || 'October 2026',
        category: data.category?.name || localPost.category || 'Technology',
        featuredImage: data.coverImage || localPost.featuredImage || '/images/how-to-choose-best-website-development-company.jpeg',
      };
    }
  } catch {
    // API fallback
  }
  return BLOG_POSTS[slug] || null;
}

export async function generateStaticParams() {
  return Object.keys(BLOG_POSTS).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: 'Article Not Found | Emperor Smart Solutions',
    };
  }

  const title = post.metaTitle ? `${post.metaTitle} | Emperor Smart Solutions` : `${post.title} | Emperor Smart Solutions`;
  const description = post.metaDescription || post.excerpt;
  const keywords = post.metaKeywords || [];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://emperorsmartsolutions.com/blog/${slug}`,
    },
    alternates: {
      canonical: `https://emperorsmartsolutions.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostContent post={post} />;
}
