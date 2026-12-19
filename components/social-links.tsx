import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
} from "@/components/brand-icons";
import { SITE } from "@/lib/site";

/* Every place you can reach me, in one list: the contact page and the home
   page's About section both render from here. `handle` is what a visitor
   sees; `href` is where the link goes. */
export const SOCIALS = [
  { name: "GitHub", handle: "lutforrahman3845", href: "https://github.com/lutforrahman3845", Icon: GithubIcon },
  { name: "LinkedIn", handle: "lutfor-rahman-dev", href: "https://www.linkedin.com/in/lutfor-rahman-dev/", Icon: LinkedinIcon },
  { name: "X", handle: "@lutf0rRahman", href: "https://x.com/lutf0rRahman", Icon: XIcon },
  { name: "Facebook", handle: "mohammed.lutfor.315", href: "https://www.facebook.com/mohammed.lutfor.315/", Icon: FacebookIcon },
  {
    name: "WhatsApp",
    handle: "+880 1571-501113",
    href: `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`,
    Icon: WhatsappIcon,
  },
] as const;
