import React, {type ReactNode} from 'react';
import Original from '@theme-original/BlogPostPage/StructuredData';
import {usePageSeoPolicy} from '@site/src/utils/usePageSeoPolicy';

export default function BlogPostStructuredData(): ReactNode {
  const policy = usePageSeoPolicy();
  if (!policy.indexable) {
    return null;
  }
  return <Original />;
}
