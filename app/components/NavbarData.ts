export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

/*
  Items with `children` render as a dropdown.
  "#" marks a page that does not exist yet.
*/
export const navbarLinks: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },

  {
    label: "About Us",
    href: "/about",
  },

  {
    label: "Tours for NRI / Foreigners",
    href: "/foreigners",
  },

  {
    label: "Tours",
    children: [
      {
        label: "Mumbai Tours",
        href: "/mumbai-tours",
      },
      {
        label: "India / Domestic Tours",
        href: "/india-tours",
      },
      {
        label: "International Tours",
        href: "/international-tours",
      },
    ],
  },

  {
    label: "Group Tours",
    href: "/groups",
  },

  {
    label: "Events & Mice",
    href: "/events-mice",
  },

  {
    label: "Cab Hire",
    href: "/cab",
  },

  {
    label: "Contact Us",
    href: "/contact",
  },
];


export const navbarContact = {
  phone1: "+91 9969422936",
  phone2: "+91 9324622153",
  email: "contact@shreejitourstravels.in",
};


export const navbarSocialLinks = {
  whatsapp: "https://wa.me/919969422936",

  facebook: "#",

  instagram: "#",

  youtube: "#",
};