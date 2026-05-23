import { routes } from "@/config/routes";
import { PermissionsEnum } from "@/data/permissions.enum";
import { atom } from "jotai";
import { FaRegUser } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoMdFitness } from "react-icons/io";
import { IconType } from "react-icons/lib";
import {
  MdCampaign,
  MdEmojiEvents,
  MdGavel,
  MdMeetingRoom,
  MdOutlineHealthAndSafety,
  MdOutlinePersonalInjury,
  MdOutlineSportsSoccer,
  MdSchedule,
  MdSportsHandball,
  MdSportsSoccer,
  MdWarning,
} from "react-icons/md";
import {
  PiBrowserDuotone,
  PiBuildingOfficeLight,
  PiCardsThree,
  PiHouseDuotone,
} from "react-icons/pi";
import { RiTeamLine } from "react-icons/ri";
import { SiFusionauth } from "react-icons/si";

export interface SubMenuItemType {
  name: string;
  description?: string;
  href: string;
  badge?: string;
}

export interface ItemType {
  name: string;
  icon: IconType;
  href?: string;
  description?: string;
  badge?: string;
  permissions?: string[];
  subMenuItems?: SubMenuItemType[];
}

export interface MenuItemsType {
  id: string;
  name: string;
  title: string;
  icon: IconType;
  menuItems: ItemType[];
}

export const carbonMenuItems: MenuItemsType[] = [
  {
    id: "1",
    name: "Administration",
    title: "Administration",
    icon: PiBrowserDuotone,
    menuItems: [
      {
        name: "Dashboard",
        href: routes.analytics.home,
        icon: PiHouseDuotone,
        permissions: [PermissionsEnum.owners_permissions],
      },
      {
        name: "Seasons",
        href: routes.seasons.home,
        icon: PiCardsThree,
        permissions: [PermissionsEnum.owners_permissions],
      },
      {
        name: "Sports",
        href: routes.sport.home,
        icon: MdOutlineSportsSoccer,
        permissions: [PermissionsEnum.owners_permissions],
      },
      {
        name: "Clubs",
        href: routes.club.home,
        icon: PiBuildingOfficeLight,
        permissions: [PermissionsEnum.owners_permissions],
      },
      {
        name: "Teams",
        href: routes.team.home,
        icon: RiTeamLine,
        permissions: [PermissionsEnum.owners_permissions],
      },
      {
        name: "Users",
        href: routes.user.home,
        icon: FaRegUser,
        permissions: [PermissionsEnum.view_users],
      },
      {
        name: "Roles",
        href: routes.role.home,
        icon: SiFusionauth,
        permissions: [PermissionsEnum.owners_permissions],
      },
    ],
  },
  {
    id: "2",
    name: "Training & Events",
    title: "Training & Events",
    icon: MdSportsSoccer,
    menuItems: [
      {
        name: "Halls",
        href: routes.hall.home,
        icon: MdMeetingRoom,
        permissions: [PermissionsEnum.view_halls],
      },
      {
        name: "Training Sessions",
        href: routes.training_session.home,
        icon: MdSportsHandball,
        permissions: [PermissionsEnum.view_training_sessions],
      },
      {
        name: "Camps",
        href: routes.camp.home,
        icon: MdCampaign,
        permissions: [PermissionsEnum.view_camps],
      },
    ],
  },
  {
    id: "3",
    name: "Competitions",
    title: "Competitions",
    icon: MdEmojiEvents,
    menuItems: [
      {
        name: "Leagues",
        href: routes.league.home,
        icon: MdEmojiEvents,
        permissions: [PermissionsEnum.view_leagues],
      },
      {
        name: "Matches",
        href: routes.match.home,
        icon: MdSportsSoccer,
        permissions: [PermissionsEnum.view_matches],
      },
    ],
  },
  {
    id: "4",
    name: "Health & Safety",
    title: "Health & Safety",
    icon: MdOutlineHealthAndSafety,
    menuItems: [
      {
        name: "Injuries",
        href: routes.injury.home,
        icon: MdOutlinePersonalInjury,
        permissions: [PermissionsEnum.view_injuries],
      },
      {
        name: "Fitness Schedule",
        href: routes.fitness_schedule.home,
        icon: IoMdFitness,
        permissions: [PermissionsEnum.view_fitness_schedule],
      },
    ],
  },
  {
    id: "5",
    name: "Penalties",
    title: "Penalties",
    icon: MdWarning,
    menuItems: [
      {
        name: "Penalties",
        href: routes.penalty.home,
        icon: MdWarning,
        permissions: [PermissionsEnum.view_penalties],
      },
    ],
  },
  {
    id: "5",
    name: "Regulations & Scheduling",
    title: "Regulations & Scheduling",
    icon: MdGavel,
    menuItems: [
      {
        name: "Regulations",
        href: routes.regulations.home,
        icon: MdGavel,
        permissions: [PermissionsEnum.view_regulations],
      },
      {
        name: "Time-Tables",
        href: routes.time_table.home,
        icon: MdSchedule,
        permissions: [PermissionsEnum.view_time_table],
      },
    ],
  },
  {
    id: "6",
    name: "Attendance",
    title: "Attendance",
    icon: FaMapLocationDot,
    menuItems: [
      {
        name: "Attendance",
        href: routes.attendance.home,
        icon: FaMapLocationDot,
        permissions: [PermissionsEnum.view_attendance],
      },
    ],
  },
];

export const carbonMenuItemAtom = atom(carbonMenuItems[0]);
