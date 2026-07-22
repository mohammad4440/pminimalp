"use client";

import { NavItemDef } from "@/UI/material/NavigationBar";
import Label from "@/UI/material/Label";
import {
  SpeedDuoTone,
  BriefcaseDuoTone,
  HandbagDuoTone,
  AnalyticsDuoTone,
  BankingDuoTone,
  BookingDuoTone,
  FileDuoTone,
  CourseDuoTone,
  ProfileDuoTone,
  HangerDuoTone,
  ShoppingCartDuoTone,
  InvoiceDuoTone,
  BlogDuoTone,
  TourDuoTone,
  FolderZipDuoTone,
  MailDuoTone,
  ChatDuoTone,
  KanbanDuoTone,
  LockShieldDuoTone,
  MenuDuoTone,
  DisabledDuoTone,
  StarsDuoTone,
  ParamsDuoTone,
  SubPathsDuoTone,
  ExternalDuoTone,
  ExternalLink,
  BlankDuoTone,
  Letter,
  CalendarDuoTone,
  NotificationDuoTone,
} from "@/UI/icons/minimal";

const generateManageMentChildren = (id: string): NavItemDef[] => [
  {
    id: `${id}-list`,
    element: "List",
    type: "sub",
    href: "/list",
  },
  {
    id: `${id}-details`,
    element: "Details",
    type: "sub",
    href: "/details",
  },
  {
    id: `${id}-create`,
    element: "Create",
    type: "sub",
    href: "/create",
  },
  {
    id: `${id}-edit`,
    element: "Edit",
    type: "sub",
    href: "/edit",
  },
];

const lessLevelItems: NavItemDef[] = [
  {
    id: "Level 1a",
    type: "sub",
    element: "Level 1a",
    children: [
      {
        id: "Level 2a",
        type: "sub",
        element: "Level 2a",
      },
      {
        id: "Level 2b",
        type: "sub",
        element: "Level 2b",
        children: [
          {
            id: "Level 3a",
            disabled: true,
            type: "sub",
            element: "Level 3a",
          },
          {
            id: "Level 3b",
            type: "sub",
            element: "Level 3b",
          },
        ],
      },
    ],
  },
  {
    id: "Level 1b",
    element: "Level 1b",
    type: "sub",
  },
];

const rootHref = "/dashboard";

export const navigationBarItems: NavItemDef[] = [
  {
    id: "overview",
    element: "OVERVIEW",
    variant: "header",
    expanded: true,
    href: rootHref,
    children: [
      {
        id: "app",
        element: "App",
        href: "/app",
        startIcon: <SpeedDuoTone />,
      },
      {
        id: "ecommerce",
        element: "Ecommerce",
        href: "/ecommerce",
        startIcon: <HandbagDuoTone />,
      },
      {
        id: "analytics",
        element: "Analytics",
        href: "/analytics",
        startIcon: <AnalyticsDuoTone />,
      },
      {
        id: "banking",
        element: "Banking",
        href: "/banking",
        startIcon: <BankingDuoTone />,
      },
      {
        id: "booking",
        element: "Booking",
        href: "/booking",
        startIcon: <BookingDuoTone />,
      },
      {
        id: "file",
        element: "File",
        href: "/file",
        startIcon: <FileDuoTone />,
      },
      {
        id: "course",
        element: "Course",
        href: "/course",
        startIcon: <CourseDuoTone />,
      },
    ],
  },
  {
    id: "management",
    element: "MANAGEMENT",
    variant: "header",
    href: rootHref,
    expanded: true,
    children: [
      {
        id: "user",
        element: "User",
        href: "/user",
        startIcon: <ProfileDuoTone />,
        children: [
          {
            id: "user-profile",
            element: "Profile",
            href: "/profile",
            type: "sub",
            children: [
              {
                id: "new-user",
                element: "New",
                href: "/new",
                type: "sub",
              },
              {
                id: "other-user",
                element: "Other",
                href: "/other",
                type: "sub",
              },
            ],
          },
          {
            id: "user-cards",
            element: "Cards",
            href: "/cards",
            type: "sub",
          },
          {
            id: "user-list",
            element: "List",
            href: "/list",
            type: "sub",
          },
          {
            id: "user-create",
            element: "Create",
            href: "/create",
            type: "sub",
          },
          {
            id: "user-edit",
            element: "Edit",
            href: "/edit",
            type: "sub",
          },
          {
            id: "user-account",
            element: "Account",
            href: "/account",
            type: "sub",
          },
        ],
      },
      {
        id: "product",
        element: "Product",
        href: "/product",
        startIcon: <HangerDuoTone />,
        children: generateManageMentChildren("product"),
      },
      {
        id: "order",
        element: "Order",
        href: "/order",
        startIcon: <ShoppingCartDuoTone />,
        children: [
          {
            id: "order-list",
            element: "List",
            href: "/list",
            type: "sub",
          },
          {
            id: "order-details",
            element: "Details",
            href: "/details",
            type: "sub",
          },
        ],
      },
      {
        id: "invoice",
        element: "Invoice",
        href: "/invoice",
        startIcon: <InvoiceDuoTone />,
        children: generateManageMentChildren("invoice"),
      },
      {
        id: "blog",
        element: "Blog",
        href: "/blog",
        startIcon: <BlogDuoTone />,
        children: generateManageMentChildren("blog"),
      },
      {
        id: "job",
        element: "Job",
        href: "/job",
        startIcon: <BriefcaseDuoTone />,
        children: generateManageMentChildren("job"),
      },
      {
        id: "tour",
        element: "Tour",
        href: "/tour",
        startIcon: <TourDuoTone />,
        children: generateManageMentChildren("tour"),
      },
      {
        id: "file-manager",
        element: "File Manager",
        href: "/fileManager",
        startIcon: <FolderZipDuoTone />,
      },
      {
        id: "mail",
        element: "Mail",
        href: "/mail",
        startIcon: <MailDuoTone />,
        endIcon: (
          <Label color="error" variant="inverted">
            +32
          </Label>
        ),
      },
      {
        id: "chat",
        element: "Chat",
        href: "/chat",
        startIcon: <ChatDuoTone />,
      },
      {
        id: "kanban",
        element: "Kanban",
        href: "/kanban",
        startIcon: <KanbanDuoTone />,
      },
    ],
  },
  {
    id: "misc",
    element: "MISC",
    variant: "header",
    expanded: true,
    href: rootHref,
    children: [
      {
        id: "permission",
        element: "Permission",
        caption: "Only admin can see this item",
        href: "/permission",
        startIcon: <LockShieldDuoTone />,
      },
      {
        id: "level",
        element: "Level",
        startIcon: <MenuDuoTone />,
        children: lessLevelItems,
      },
      {
        id: "disabled",
        element: "Disabled",
        disabled: true,
        startIcon: <DisabledDuoTone />,
      },
      {
        id: "label",
        element: "Label",
        startIcon: <StarsDuoTone />,
        endIcon: (
          <Label
            color="info"
            variant="inverted"
            startIcon={<NotificationDuoTone />}
          >
            NEW
          </Label>
        ),
      },
      {
        id: "caption",
        element: "Caption",
        startIcon: <MenuDuoTone />,
        caption:
          "Quisque malesuada placerat nisl. In hac habitasse platea dictumst. Cras id dui. Pellentesque commodo eros a enim. Morbi mollis tellus ac sapien.",
      },
      {
        id: "params",
        element: "Params",
        startIcon: <ParamsDuoTone />,
        href: "/params/e99f09a7-dd88-40d5-b1c8-1daf80c2d7b1",
      },
      {
        id: "subpaths",
        element: "Subpaths",
        startIcon: <SubPathsDuoTone />,
        href: "/subpaths",
      },
      {
        id: "external-link",
        element: "External link",
        href: "https://www.google.com",
        startIcon: <ExternalDuoTone />,
        endIcon: <ExternalLink style={{ width: 16, height: 16 }} />,
      },
      {
        id: "blank",
        element: "Blank",
        href: "/blank",
        startIcon: <BlankDuoTone />,
      },
    ],
  },
];
