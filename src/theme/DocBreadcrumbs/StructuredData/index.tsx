import React, {type ReactNode} from 'react';
import Original from '@theme-original/DocBreadcrumbs/StructuredData';
import type {Props} from '@theme/DocBreadcrumbs/StructuredData';
import {usePageSeoPolicy} from '@site/src/utils/usePageSeoPolicy';

export default function DocBreadcrumbsStructuredData(props: Props): ReactNode {
  const policy = usePageSeoPolicy();
  if (!policy.indexable) {
    return null;
  }
  return <Original {...props} />;
}
