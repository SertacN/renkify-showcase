import createMiddleware from "next-intl/middleware";
import { routing } from "../i18n/routing";

export default createMiddleware(routing);

export const config = {
    // Metadata route'ları (uzantısız olan opengraph-image dahil) i18n
    // yönlendirmesinden hariç tut; noktalı yollar (.png/.xml/.txt) zaten hariç.
    matcher: ["/((?!api|_next|opengraph-image|.*\\..*).*)"],
};
