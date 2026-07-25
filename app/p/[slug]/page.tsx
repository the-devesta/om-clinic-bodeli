import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { getCustomPageBySlug } from '@/lib/cms';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params);
  const page = getCustomPageBySlug(resolvedParams.slug);
  if (!page) {
    return {
      title: 'Page Not Found — OM Clinic Bodeli',
    };
  }

  return {
    title: `${page.title} — OM Clinic Bodeli`,
    description: page.metaDescription || `Read ${page.title} at OM Clinic Bodeli`,
    alternates: {
      canonical: `https://omclinicbodeli.com/p/${page.slug}`,
    },
  };
}

export default async function DynamicCustomPage({ params }: Props) {
  const resolvedParams = await Promise.resolve(params);
  const page = getCustomPageBySlug(resolvedParams.slug);

  if (!page || !page.published) {
    notFound();
  }

  return (
    <div style={{ fontFamily: 'var(--font-jakarta), sans-serif', color: '#22302a', minHeight: '100vh' }}>
      <Header />
      <main>
        {/* Dynamic Page Hero Banner */}
        <section
          style={{
            background: 'linear-gradient(180deg, #eef4ea 0%, #f6f5ef 100%)',
            padding: '56px 20px 40px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div
              style={{
                fontSize: '12px',
                letterSpacing: '0.28em',
                color: '#7a5b28',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '10px',
              }}
            >
              OM Clinic Information Portal
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-cinzel), serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 44px)',
                color: '#175427',
                margin: 0,
              }}
            >
              {page.title}
            </h1>
          </div>
        </section>

        {/* Dynamic Rich Markdown Body Content */}
        <section
          style={{
            maxWidth: '900px',
            margin: '40px auto 70px',
            padding: '0 20px',
          }}
        >
          <div
            className="markdown-content"
            style={{
              background: '#ffffff',
              border: '1px solid #e9e7dc',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: '0 8px 30px rgba(23,84,39,0.05)',
              fontSize: '16.5px',
              lineHeight: 1.75,
              color: '#38453e',
            }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{page.content}</ReactMarkdown>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
