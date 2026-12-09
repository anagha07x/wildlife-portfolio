declare module '*.mdx' {
  import type { MDXContent } from 'mdx/types';
  const MDX: MDXContent;
  export default MDX;
}
