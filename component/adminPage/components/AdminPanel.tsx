"use client";

import { Box, Stack, Tab, Tabs, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import PermiissionTabs from "./tabs/PermisionTabs";
import MotionGraphy from "./tabs/MotionGraphy";
import Movie from "./tabs/Movie";
import Audio from "./tabs/Audio";
import Graphic from "./tabs/Graphic";
import Report from "./tabs/Report";
import Customers from "./tabs/Customers";
import StaffMembers from "./tabs/StaffMembers";
import SocialMedia from "./tabs/SocialMedia";
import AIVideos from "./tabs/AIVideos";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export type PermissionType = {
  can_add_motion_graphic: boolean;
  can_add_graphic_design: boolean;
  can_add_movie_and_document: boolean;
  can_add_audio: boolean;
  can_add_ai_videos: boolean;
};

const allTabs = [
  { id: 0, label: "دسترسی ها" },
  { id: 1, label: "موشن گرافی" },
  { id: 2, label: "فیلم و مستند" },
  { id: 3, label: "صوت و نریشن" },
  { id: 4, label: "گرافیک دیزاین" },
  { id: 5, label: "هوش مصنوعی" },
  { id: 6, label: "همراهان" },
  { id: 7, label: "اعضا" },
  { id: 8, label: "شبکه اجتماعی" },
  { id: 9, label: "سفارشات" },
];

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
}

const AdminPanel = () => {
  const [value, setValue] = useState<number>(0);

  const [storedPermission, setStoredPermission] = useState<PermissionType>({
    can_add_motion_graphic: false,
    can_add_graphic_design: false,
    can_add_movie_and_document: false,
    can_add_audio: false,
    can_add_ai_videos: false,
  });

  const [userRole, setUserRole] = useState("admin");
  const [adminName, setAdminName] = useState("ادمین");

  useEffect(() => {
    try {
      const permissions = JSON.parse(
        localStorage.getItem("permissions") || "{}",
      );

      setStoredPermission(permissions);
      setUserRole(localStorage.getItem("role") || "admin");
      setAdminName(localStorage.getItem("name") || "ادمین");
    } catch (error) {
      console.error("Failed to load admin information:", error);
    }
  }, []);

  const mapPermissionsToNumbers = (permissions: PermissionType): number[] => {
    const result: number[] = [];

    if (permissions.can_add_motion_graphic) result.push(1);
    if (permissions.can_add_movie_and_document) result.push(2);
    if (permissions.can_add_audio) result.push(3);
    if (permissions.can_add_graphic_design) result.push(4);
    if (permissions.can_add_ai_videos) result.push(5);

    return result;
  };

  const getVisibleTabs = (role: string, permissions: PermissionType) => {
    if (role === "Administrator") return allTabs;

    const hiddenForAdmin = [0, 6, 7, 8];

    const allowedPermissions = mapPermissionsToNumbers(permissions);

    return allTabs.filter((tab) => {
      if (hiddenForAdmin.includes(tab.id)) return false;
      return allowedPermissions.includes(tab.id);
    });
  };

  const visibleTabs = getVisibleTabs(userRole, storedPermission);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  useEffect(() => {
    if (visibleTabs.length > 0) {
      setValue(visibleTabs[0].id);
    }
  }, [userRole, storedPermission]);

  return (
    <Stack width={"100vw"} height={"100vh"} overflow={"hidden"}>
      <Stack width={"100%"} px={5} py={2} gap={2}>
        <Stack>
          <Typography component={"h1"} fontSize={25} fontWeight={600}>
            پنل مدیریت
          </Typography>
        </Stack>
        <Stack direction={"row"} gap={1}>
          <Typography component={"h2"} fontSize={18}>
            نام ادمین:
          </Typography>
          <Typography component={"h2"} fontSize={18} color="secondary.main">
            {adminName}
          </Typography>
        </Stack>
      </Stack>

      <Stack>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="تب های اختیارات"
            sx={{ pr: 3 }}
          >
            {visibleTabs.map((tab, index) => (
              <Tab
                key={tab.id}
                label={tab.label}
                value={tab.id}
                sx={{ fontSize: 20 }}
              />
            ))}
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <PermiissionTabs />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <MotionGraphy />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Movie />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <Audio />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <Graphic />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={5}>
          <AIVideos />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={6}>
          <Customers />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={7}>
          <StaffMembers />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={8}>
          <SocialMedia />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={9}>
          <Report />
        </CustomTabPanel>
      </Stack>
    </Stack>
  );
};

export default AdminPanel;
