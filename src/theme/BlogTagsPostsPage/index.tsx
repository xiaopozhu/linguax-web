import React, {type ReactNode} from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import Original from '@theme-original/BlogTagsPostsPage';
import type {Props} from '@theme/BlogTagsPostsPage';
import {paginatedMetadata} from '../BlogListPage/metadata';

export default function BlogTagsPostsPage(props: Props): ReactNode {
  const {tag, listMetadata} = props;
  const description = tag.description
    ? paginatedMetadata('', tag.description, listMetadata.page).description
    : undefined;
  return <><Original {...props} /><PageMetadata description={description} /></>;
}
