import React from 'react';
import BlogPostItems from '@theme-original/BlogPostItems';
import Heading from '@theme/Heading';

// The list of letters gets a heading of its own.
export default function BlogPostItemsWrapper(props) {
  return (
    <>
      <header className="nyt-top">
        <Heading as="h1">Nyt i FlowAgent</Heading>
        <p>Hver måned fortæller vi, hvad der er blevet nyt og bedre. Det nyeste står øverst.</p>
      </header>
      <BlogPostItems {...props} />
    </>
  );
}
