import dynamic, { DynamicOptions, LoaderComponent } from "next/dynamic";
import { PageLoader } from "./RouteLoader";

/**
 * Renders a component with next/dynamic with no `ssr`.
 */
export function createDynamic<P = {}>(
  loader: () => LoaderComponent<P>,
  options?: DynamicOptions<P> & { caption?: string | null },
) {
  return dynamic(loader, {
    loading: () => <PageLoader caption={options?.caption ?? "Preparing"} />,
    ssr: false,
    ...options,
  });
}
