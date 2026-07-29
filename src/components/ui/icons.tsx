import type { IconType } from "react-icons";
import {
  SiDocker,
  SiKubernetes,
  SiGooglecloud,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiLinux,
  SiPrometheus,
  SiGrafana,
  SiNginx,
  SiSonarqubeserver,
  SiElastic,
} from "react-icons/si";
import { FaAws, FaWindows } from "react-icons/fa";
import { TbBrandAzure } from "react-icons/tb";
import { DiMsqlServer } from "react-icons/di";
import {
  FiActivity,
  FiAward,
  FiBox,
  FiCloud,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiMail,
  FiServer,
  FiTrendingUp,
  FiUsers,
  FiWifi,
  FiZap,
  FiLinkedin,
  FiGithub,
  FiMic,
} from "react-icons/fi";

export const iconMap: Record<string, IconType> = {
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: FaAws,
  azure: TbBrandAzure,
  gcp: SiGooglecloud,
  terraform: SiTerraform,
  ansible: SiAnsible,
  jenkins: SiJenkins,
  git: SiGit,
  github: SiGithub,
  githubActions: SiGithubactions,
  linux: SiLinux,
  windows: FaWindows,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
  nginx: SiNginx,
  iis: FiServer,
  sonarqube: SiSonarqubeserver,
  zabbix: FiActivity,
  elastic: SiElastic,
  mssql: DiMsqlServer,
  network: FiWifi,
  cloud: FiCloud,
  gitBranch: FiGitBranch,
  container: FiBox,
  server: FiServer,
  database: FiDatabase,
  workflow: FiZap,
  layers: FiLayers,
  activity: FiActivity,
  graduation: FiAward,
  users: FiUsers,
  presentation: FiMic,
  trendingUp: FiTrendingUp,
  mail: FiMail,
  linkedin: FiLinkedin,
};

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? FiCloud;
  return <Icon className={className} aria-hidden="true" />;
}

export { FiGithub, FiLinkedin, FiMail };
