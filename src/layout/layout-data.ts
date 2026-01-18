import {
  Home,
  Shield,
  Users,
  GraduationCap,
  BookOpen,
  User,
  BookTemplate,
} from "lucide-react";

export const links = {
  admin: [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: Home,
    },
    {
      label: "Admins",
      path: "/admin/admins",
      icon: Shield,
    },
    {
      label: "Teachers",
      path: "/admin/teachers",
      icon: Users,
    },
    {
      label: "Students",
      path: "/admin/students",
      icon: GraduationCap,
    },
    {
      label: "Lessons",
      path: "/admin/lessons",
      icon: BookOpen,
    },
    {
      label: "Profile",
      path: "/admin/profile",
      icon: User,
    },
  ],
  teacher: [
    {
      label: "My Lessons",
      path: "/teacher/lessons",
      icon: Home,
    },
    {
      label: "Lesson Templates",
      path: "/teacher/lesson-template",
      icon: BookTemplate,
    },
    {
      label: "Profile",
      path: "/teacher/profile",
      icon: User,
    },
  ],
};
