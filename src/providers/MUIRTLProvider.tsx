import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { ReactNode } from "react";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
type Props = {
  children: ReactNode;
};
const cacheRtl = createCache({
  key: "muirtl",
  prepend: true,
  stylisPlugins: [prefixer, rtlPlugin],
});
function MUIRTLProvider({ children }: Props) {
  return <CacheProvider value={cacheRtl}>{children}</CacheProvider>;
}

export default MUIRTLProvider;
