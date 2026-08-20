import { NavListProps } from 'src/components/nav-section';
import SvgColor from 'src/components/svg-color';
import Iconify from 'src/components/iconify';
import { rolePTPL } from 'src/config-global';
import { paths } from 'src/pages/paths';

// ----------------------------------------------------------------------

const icon = (name: string) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
  // OR
  // <Iconify icon="fluent:mail-24-filled" />
  // https://icon-sets.iconify.design/solar/
  // https://www.streamlinehq.com/icons
);

const ICONS = {
  job: icon('ic_job'),
  blog: icon('ic_blog'),
  chat: icon('ic_chat'),
  mail: icon('ic_mail'),
  user: icon('ic_user'),
  file: icon('ic_file'),
  lock: icon('ic_lock'),
  tour: icon('ic_tour'),
  order: icon('ic_order'),
  label: icon('ic_label'),
  blank: icon('ic_blank'),
  kanban: icon('ic_kanban'),
  folder: icon('ic_folder'),
  banking: icon('ic_banking'),
  booking: icon('ic_booking'),
  invoice: icon('ic_invoice'),
  product: icon('ic_product'),
  calendar: icon('ic_calendar'),
  disabled: icon('ic_disabled'),
  external: icon('ic_external'),
  menuItem: icon('ic_menu_item'),
  ecommerce: icon('ic_ecommerce'),
  analytics: icon('ic_analytics'),
  dashboard: icon('ic_dashboard'),
};

// ----------------------------------------------------------------------

const navItem: {
  subheader: string;
  items: NavListProps[];
}[] = [
  // OVERVIEW
  // ----------------------------------------------------------------------
  {
    subheader: 'overview',
    items: [
      { title: 'dashboard', path: paths.dashboard.root, icon: ICONS.dashboard, roles: rolePTPL },
      // {
      //   title: 'master',
      //   path: paths.dashboard.ptplIT.QRMaster,
      //   icon: <QrCode />,
      //   roles: ['PTPL_IT', 'SUPERSAIYAN'],
      // },

      // // VENDOR
      // { title: 'dashboard', path: paths.vendor.root, icon: ICONS.dashboard, roles: ['VENDOR'] },

      // { title: 'Search QR', path: paths.searchQR, icon: <QrCode2 /> },
    ],
  },
  {
    subheader: 'Post It (Private Publication)',
    items: [
      {
        title: 'Extension',
        path: paths.extension.root,
        icon: <Iconify icon="solar:widget-5-bold-duotone" />,
        roles: rolePTPL,
      },
      {
        title: 'Bookmarked List',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:bookmark-bold-duotone" />,
        roles: rolePTPL,
      },
      {
        title: 'Admin List',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:shield-user-bold-duotone" />,
        roles: ['PTPL_IT', 'SUPERSAIYAN'],
      },
      {
        title: 'Squad',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:users-group-rounded-bold-duotone" />,
        roles: rolePTPL,
      },
      {
        title: 'Post It',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:document-add-bold-duotone" />,
      },
    ],
  },
  {
    subheader: 'Blog It (Public Publication)',
    items: [
      {
        title: 'Blog List',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:book-2-bold-duotone" />,
        roles: rolePTPL,
      },
      {
        title: 'Blog Upload List',
        path: paths.dashboard.root,
        icon: <Iconify icon="solar:cloud-upload-bold-duotone" />,
        roles: rolePTPL,
      },
    ],
  },

  // MANAGEMENT
  // ----------------------------------------------------------------------
  {
    subheader: 'administration',
    items: [
      {
        title: 'user',
        path: paths.user.root,
        icon: <Iconify icon="solar:user-bold-duotone" />,
        // children: [
        //   { title: 'account', path: paths.user.root },
        //   // { title: 'web authn', path: paths.user.settings },
        // ],
        roles: rolePTPL,
      },
      {
        roles: ['PTPL_IT', 'SUPERSAIYAN'],
        title: 'Management',
        path: '#',
        icon: <Iconify icon="solar:settings-bold-duotone" />,
        children: [
          {
            title: 'user',
            path: paths.userManagement.root,
            icon: <Iconify icon="solar:users-group-two-rounded-bold-duotone" />,
          },
          {
            title: 'team',
            path: paths.teamManagement.root,
            icon: <Iconify icon="solar:users-group-rounded-bold-duotone" />,
          },
        ],
      },
      {
        title: 'user manual',
        path: paths.userManual.root,
        icon: <Iconify icon="solar:document-bold-duotone" />,
        roles: rolePTPL,
      },
    ],
  },
];

export function useNavData() {
  const data = [...navItem];

  return data;
}
