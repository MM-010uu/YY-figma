import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { RoleSelection } from "./pages/RoleSelection";
import { Home } from "./pages/Home";
import { EmergencyCall } from "./pages/EmergencyCall";
import { FirstAid } from "./pages/FirstAid";
import { FacilityMap } from "./pages/FacilityMap";
import { ElderlyMode } from "./pages/ElderlyMode";
import { ElderlyMapPage } from "./pages/ElderlyMapPage";
import { ElderlyFirstAidPage } from "./pages/ElderlyFirstAidPage";
import { ElderlyHealthMonitorPage } from "./pages/ElderlyHealthMonitorPage";
import { ProfessionalMode } from "./pages/ProfessionalMode";
import { Profile } from "./pages/Profile";
import { Education } from "./pages/Education";
import { Volunteer } from "./pages/Volunteer";
import { HealthMonitor } from "./pages/HealthMonitor";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Login },
      { path: "role-select", Component: RoleSelection },
      { path: "home", Component: Home },
      { path: "emergency", Component: EmergencyCall },
      { path: "education", Component: Education },
      { path: "volunteer", Component: Volunteer },
      { path: "health-monitor", Component: HealthMonitor },
      { path: "first-aid", Component: FirstAid },
      { path: "map", Component: FacilityMap },
      { path: "elderly", Component: ElderlyMode },
      { path: "elderly/map", Component: ElderlyMapPage },
      { path: "elderly/first-aid", Component: ElderlyFirstAidPage },
      { path: "elderly/health", Component: ElderlyHealthMonitorPage },
      { path: "professional", Component: ProfessionalMode },
      { path: "profile", Component: Profile },
      { path: "*", Component: NotFound },
    ],
  },
]);