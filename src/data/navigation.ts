import type { NavigationItem } from '../types';
import { serviceCategories as servicesData } from './yamlLoader';

interface Subcategory {
  name: string;
  slug: string;
}

interface Category {
  category: string;
  slug: string;
  subcategories: Subcategory[];
}

export const mainNavigation: NavigationItem[] = [
  { label: 'Home', labelKey: 'navbar.home', href: '/' },
  { label: 'News', labelKey: 'navbar.news', href: '/news' },
  {
    label: 'Services',
    labelKey: 'navbar.services',
    href: '/services',
    children: [
      ...(servicesData.categories as Category[]).map(category => ({
        label: category.category,
        labelKey: `categories.${category.slug}.name`,
        href: `/services/${category.slug}`,
      })),
      {
        label: "Citizens' Charter",
        labelKey: 'breadcrumbs.charter',
        href: '/services/charter',
      },
    ],
  },
  {
    label: 'Government',
    labelKey: 'navbar.government',
    href: '/government',
    children: [
      {
        label: 'Executive Department',
        labelKey: 'navbar.governmentItems.executive',
        href: '/government/departments/executive',
      },
      {
        label: '8th Sangguniang Panlungsod',
        labelKey: 'navbar.governmentItems.legislative',
        href: '/government/departments/legislative',
      },
      {
        label: 'Department & Office Heads',
        labelKey: 'navbar.governmentItems.departmentHeads',
        href: '/government/departments/department-heads',
      },
      {
        label: '29 Barangays',
        labelKey: 'navbar.governmentItems.barangays',
        href: '/government/departments/barangays',
      },
    ],
  },
  {
    label: 'Facilities',
    labelKey: 'navbar.facilities',
    href: '/government/facilities',
    children: [
      {
        label: 'Education',
        labelKey: 'navbar.facilitiesItems.education',
        href: '/government/facilities/education',
      },
      {
        label: 'Health',
        labelKey: 'navbar.facilitiesItems.health',
        href: '/government/facilities/health',
      },
      {
        label: 'Social Welfare',
        labelKey: 'navbar.facilitiesItems.socialWelfare',
        href: '/government/facilities/social-welfare',
      },
      {
        label: 'Protective Services',
        labelKey: 'navbar.facilitiesItems.protectiveServices',
        href: '/government/facilities/protective-services',
      },
      {
        label: 'Sports and Recreation',
        labelKey: 'navbar.facilitiesItems.sportsAndRecreation',
        href: '/government/facilities/sports-and-recreation',
      },
    ],
  },
  {
    label: 'Ordinances',
    labelKey: 'navbar.ordinances',
    href: '/government/guides-and-regulations',
    children: [
      {
        label: 'Ordinances',
        labelKey: 'breadcrumbs.ordinances',
        href: '/government/guides-and-regulations/ordinances',
      },
      {
        label: 'Resolutions',
        labelKey: 'breadcrumbs.resolutions',
        href: '/government/guides-and-regulations/resolutions',
      },
    ],
  },
  { label: 'Statistics', labelKey: 'navbar.statistics', href: '/city-data' },
  {
    label: 'Transparency',
    labelKey: 'navbar.transparency',
    href: '/government/transparency-documents',
  },
  { label: 'Contact', labelKey: 'navbar.contact', href: '/contact' },
];

export const footerNavigation = {
  mainSections: [
    {
      title: 'About',
      titleKey: 'footerNav.about.title',
      links: [
        {
          label: 'About BetterBogo',
          labelKey: 'footerNav.about.aboutBetterBogo',
          href: '/about',
        },
        {
          label: 'Accessibility',
          labelKey: 'footerNav.about.accessibility',
          href: '/accessibility',
        },
        {
          label: 'Official Bogo City Website',
          labelKey: 'footerNav.about.officialWebsite',
          href: 'https://cityofbogocebu.gov.ph',
        },
        {
          label: "Citizen's Charter",
          labelKey: 'footerNav.about.charter',
          href: 'https://cityofbogocebu.gov.ph/citizens-charter/',
        },
        {
          label: 'BetterBogo on GitHub',
          labelKey: 'footerNav.about.github',
          href: 'https://github.com/seven-err/betterbogo',
        },
      ],
    },
    {
      title: 'Services',
      titleKey: 'footerNav.services.title',
      links: [
        {
          label: 'All Services',
          labelKey: 'footerNav.services.allServices',
          href: '/services',
        },
        ...(servicesData.categories as Category[])
          .slice(0, 6)
          .map(category => ({
            label: category.category,
            labelKey: `categories.${category.slug}.name`,
            href: `/services/${category.slug}`,
          })),
        {
          label: 'Disaster Preparedness',
          labelKey: 'footerNav.services.disasterPreparedness',
          href: '/services/disaster-preparedness',
        },
      ],
    },
    {
      title: 'Government',
      titleKey: 'footerNav.government.title',
      links: [
        {
          label: 'Executive Department',
          labelKey: 'footerNav.government.executive',
          href: '/government/departments/executive',
        },
        {
          label: '8th Sangguniang Panlungsod',
          labelKey: 'footerNav.government.legislative',
          href: '/government/departments/legislative',
        },
        {
          label: 'Department & Office Heads',
          labelKey: 'footerNav.government.departmentHeads',
          href: '/government/departments/department-heads',
        },
        {
          label: '29 Barangays',
          labelKey: 'footerNav.government.barangays',
          href: '/government/departments/barangays',
        },
        {
          label: 'Transparency Documents',
          labelKey: 'footerNav.government.transparency',
          href: '/government/transparency-documents',
        },
        {
          label: 'Budget Transparency Portal',
          labelKey: 'footerNav.government.budgetPortal',
          href: 'https://betterbogo-budget.vercel.app',
        },
        {
          label: 'Open Data PH',
          labelKey: 'footerNav.government.openData',
          href: 'https://data.gov.ph',
        },
        {
          label: 'Freedom of Information',
          labelKey: 'footerNav.government.foi',
          href: 'https://www.foi.gov.ph',
        },
        {
          label: 'BetterGov.ph',
          labelKey: 'footerNav.government.betterGov',
          href: 'https://bettergov.ph',
        },
      ],
    },
  ],
  // Official City of Bogo channels: facebook.com/lgubogo, @cityofbogocebu,
  // @citygovtofbogo and the city email alias.
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/lgubogo' },
    { label: 'X', href: 'https://x.com/cityofbogocebu' },
    { label: 'Instagram', href: 'https://www.instagram.com/citygovtofbogo' },
    { label: 'Email', href: 'mailto:cityofbogo@gmail.com' },
  ],
};
