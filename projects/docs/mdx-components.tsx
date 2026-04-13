import {useMDXComponents as getDocsMDXComponents} from 'nextra-theme-docs';
import {Callout, Cards} from 'nextra/components';
import {Badge, RxLink, RefCards} from './';

const docsComponents = getDocsMDXComponents({});

export function useMDXComponents(components: Record<string, unknown>) {
  return {
    ...docsComponents,
    Badge,
    RxLink,
    RefCards,
    Callout,
    Cards,
    ...components,
  };
}
