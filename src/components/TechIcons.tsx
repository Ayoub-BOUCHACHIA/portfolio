import type { SVGProps } from "react";

export type TechIconId =
  | "nifi"
  | "superset"
  | "kubernetes"
  | "docker"
  | "python"
  | "postgresql"
  | "airflow"
  | "kafka"
  | "dbt"
  | "spark"
  | "react"
  | "typescript"
  | "django"
  | "flask"
  | "grafana"
  | "prometheus"
  | "aws"
  | "gitlab"
  | "github"
  | "git"
  | "linux"
  | "terraform"
  | "playwright"
  | "jupyter"
  | "nginx"
  | "sentry"
  | "linkedin";

interface TechLogoProps extends SVGProps<SVGSVGElement> {
  icon: TechIconId;
}

export function ApacheNiFiIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.2C8.9 6.6 5.2 10.6 5.2 14.9a6.8 6.8 0 0 0 13.6 0c0-4.3-3.7-8.3-6.8-12.7Z"
        fill="#0E7490"
        fillOpacity="0.28"
        stroke="#22D3EE"
        strokeWidth="1.5"
      />
      <path
        d="M12 6.2c-1.9 2.9-4 5.5-4 8.4a4 4 0 0 0 8 0c0-2.9-2.1-5.5-4-8.4Z"
        fill="#06B6D4"
      />
      <path
        d="M9.4 14.8c.7 1.3 2 2 3.6 1.8"
        stroke="#ECFEFF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ApacheSupersetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.2 14.8c0-2.7 2.2-4.8 4.9-4.8 2.9 0 4.6 4 7.5 4 1.8 0 3.2-1.4 3.2-3.2 0-1.8-1.4-3.2-3.2-3.2-1.6 0-2.8.9-3.7 2.1"
        stroke="#22D3EE"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M19.8 9.2c0 2.7-2.2 4.8-4.9 4.8-2.9 0-4.6-4-7.5-4-1.8 0-3.2 1.4-3.2 3.2 0 1.8 1.4 3.2 3.2 3.2 1.6 0 2.8-.9 3.7-2.1"
        stroke="#34D399"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KubernetesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <polygon
        points="12,2 20,6.2 22,15 16.4,21.8 7.6,21.8 2,15 4,6.2"
        fill="#326CE5"
        fillOpacity="0.25"
        stroke="#60A5FA"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12.2" r="3.4" stroke="#93C5FD" strokeWidth="1.5" />
      <circle cx="12" cy="12.2" r="1.2" fill="#EFF6FF" />
      <path
        d="M12 5.4v3.4M17.8 9.2l-3 1.6M17.2 16.4l-2.6-2.1M12 19v-3.4M6.8 16.4l2.6-2.1M6.2 9.2l3 1.6"
        stroke="#DBEAFE"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DockerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="4" y="10" width="2.7" height="2.4" rx="0.4" fill="#38BDF8" />
      <rect x="7.3" y="10" width="2.7" height="2.4" rx="0.4" fill="#38BDF8" />
      <rect x="10.6" y="10" width="2.7" height="2.4" rx="0.4" fill="#38BDF8" />
      <rect x="7.3" y="7.1" width="2.7" height="2.4" rx="0.4" fill="#60A5FA" />
      <rect x="10.6" y="7.1" width="2.7" height="2.4" rx="0.4" fill="#60A5FA" />
      <rect x="10.6" y="4.2" width="2.7" height="2.4" rx="0.4" fill="#93C5FD" />
      <rect x="13.9" y="10" width="2.7" height="2.4" rx="0.4" fill="#38BDF8" />
      <path
        d="M2.5 13.4h14.7c.7-1.2 1.8-1.8 3.2-1.7-.4 1.3-.2 2.4.9 3.1-1 .9-2.3 1.2-3.6 1-1.3 2.8-4.2 4.4-8.3 4.4-4.2 0-6.9-2.2-6.9-6.8Z"
        fill="#2496ED"
      />
      <circle cx="7.2" cy="15.8" r="0.7" fill="#EFF6FF" />
    </svg>
  );
}

export function PythonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M11.8 2.5c-3.9 0-3.7 1.7-3.7 1.7v2.1h3.8v.8H6.2S3 6.8 3 11.2c0 4.4 2.8 4.2 2.8 4.2h1.7v-2.3s-.1-2.8 2.8-2.8h4.5s2.6.1 2.6-2.5V4.9s.4-2.4-5.6-2.4Z"
        fill="#3B82F6"
      />
      <circle cx="9.8" cy="4.8" r="0.75" fill="#EFF6FF" />
      <path
        d="M12.2 21.5c3.9 0 3.7-1.7 3.7-1.7v-2.1h-3.8v-.8h5.7s3.2.3 3.2-4.1c0-4.4-2.8-4.2-2.8-4.2h-1.7v2.3s.1 2.8-2.8 2.8H9.2s-2.6-.1-2.6 2.5v2.9s-.4 2.4 5.6 2.4Z"
        fill="#FACC15"
      />
      <circle cx="14.2" cy="19.2" r="0.75" fill="#18181B" />
    </svg>
  );
}

export function PostgreSQLIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <ellipse
        cx="12"
        cy="6"
        rx="7.5"
        ry="3"
        fill="#336791"
        stroke="#60A5FA"
        strokeWidth="1.5"
      />
      <path
        d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"
        stroke="#60A5FA"
        strokeWidth="1.5"
      />
      <path
        d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"
        fill="#336791"
        fillOpacity="0.32"
        stroke="#93C5FD"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function AirflowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 12 6.5 3.5C9.5 3 12 5.2 12 8.8V12Z" fill="#017CEE" />
      <path d="M12 12l8.5-5.5C21 9.5 18.8 12 15.2 12H12Z" fill="#00C7D4" />
      <path d="M12 12l5.5 8.5C14.5 21 12 18.8 12 15.2V12Z" fill="#E43921" />
      <path d="M12 12l-8.5 5.5C3 14.5 5.2 12 8.8 12H12Z" fill="#10B981" />
      <circle cx="12" cy="12" r="1.8" fill="#F8FAFC" />
    </svg>
  );
}

export function KafkaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="9" cy="12" r="2.7" stroke="#E2E8F0" strokeWidth="1.6" />
      <circle cx="9" cy="4.5" r="2" fill="#22D3EE" />
      <circle cx="9" cy="19.5" r="2" fill="#22D3EE" />
      <circle cx="16.8" cy="7.5" r="2" fill="#818CF8" />
      <circle cx="16.8" cy="16.5" r="2" fill="#818CF8" />
      <path
        d="M9 6.5v2.8M9 14.7v2.8M11.3 10.6l3.7-2.1M11.3 13.4l3.7 2.1"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DbtIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 6.2c2.8-.6 5.2.7 7.5 3.6 2.3-2.9 4.7-4.2 7.5-3.6.6 2.8-.7 5.2-3.6 7.5 2.9 2.3 4.2 4.7 3.6 7.5-2.8.6-5.2-.7-7.5-3.6-2.3 2.9-4.7 4.2-7.5 3.6-.6-2.8.7-5.2 3.6-7.5-2.9-2.3-4.2-4.7-3.6-7.5Z"
        fill="#FF694B"
        fillOpacity="0.22"
        stroke="#FF694B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13.7" r="2.1" fill="#FF694B" />
    </svg>
  );
}

export function SparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m12.8 2.5 2.1 5.8 6.1.4-4.7 3.9 1.6 5.9-5.3-3.2-5.1 3.2 1.6-5.9L4.4 8.7l6.1-.4 2.3-5.8Z"
        fill="#F97316"
        fillOpacity="0.25"
        stroke="#FB923C"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReactLogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="1.9" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9.2" ry="3.6" stroke="#61DAFB" strokeWidth="1.35" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.2"
        ry="3.6"
        transform="rotate(60 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.35"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.2"
        ry="3.6"
        transform="rotate(120 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.35"
      />
    </svg>
  );
}

export function TypeScriptIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.8" fill="#3178C6" />
      <path
        d="M7.3 10.6h5.4M10 10.6v7.1M18.4 11.7c-.5-.6-1.2-.9-2.1-.9-1.2 0-2 .6-2 1.5 0 .9.7 1.3 2 1.7 1.5.4 2.3 1 2.3 2.1 0 1.2-1 1.9-2.4 1.9-1.1 0-1.9-.4-2.4-1.1"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DjangoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="4"
        fill="#064E3B"
        stroke="#34D399"
        strokeWidth="1.4"
      />
      <path
        d="M11.6 6.8v8.4a2.4 2.4 0 0 1-2.5 2.4c-1.4 0-2.4-1-2.4-2.4s1-2.4 2.4-2.4h2.5M15.8 10.4v6.7c0 1.4-.7 2.2-2 2.5M15.8 7.5v.4"
        stroke="#6EE7B7"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FlaskIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9.5 3.5h5M10.5 3.5v4.6L5.4 17.5A2.2 2.2 0 0 0 7.3 20.8h9.4a2.2 2.2 0 0 0 1.9-3.3L13.5 8.1V3.5"
        stroke="#E4E4E7"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 15.2h9.6l1.4 2.6c.4.8-.1 1.6-1 1.6H6.8c-.9 0-1.4-.8-1-1.6l1.4-2.6Z"
        fill="#38BDF8"
        fillOpacity="0.45"
      />
    </svg>
  );
}

export function GrafanaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3.2a8.8 8.8 0 1 0 7.6 13.2"
        stroke="#F97316"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12 7a5 5 0 1 0 4.6 6.9"
        stroke="#FACC15"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="1.9" fill="#FB923C" />
    </svg>
  );
}

export function PrometheusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle
        cx="12"
        cy="12"
        r="9.2"
        fill="#E6522C"
        fillOpacity="0.2"
        stroke="#F97316"
        strokeWidth="1.5"
      />
      <path
        d="M12 5.6c1.9 2 3.3 3.7 3.3 5.7a3.3 3.3 0 0 1-6.6 0c0-2 1.4-3.7 3.3-5.7Z"
        fill="#FB923C"
      />
      <path
        d="M8.3 16.5h7.4M9.5 18.6h5"
        stroke="#FED7AA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AwsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.8 14.2a3.6 3.6 0 0 1 .4-7.2A4.8 4.8 0 0 1 16.5 8a3.2 3.2 0 0 1 .9 6.2H6.8Z"
        fill="#F59E0B"
        fillOpacity="0.2"
        stroke="#FBBF24"
        strokeWidth="1.5"
      />
      <path
        d="M5.2 17.8c4.2 2.4 9.4 2.4 13.6 0M17.2 16.9l2 .8-.7 2"
        stroke="#F97316"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitLabIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 20.5 3.2 13.8 5.8 4.5l2.5 6.8h7.4l2.5-6.8 2.6 9.3L12 20.5Z"
        fill="#FC6D26"
        fillOpacity="0.28"
        stroke="#FB923C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 20.5 8.3 11.3h7.4L12 20.5Z" fill="#E24329" />
    </svg>
  );
}

export function GitHubLogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function GitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="12"
        y="2.4"
        width="13.5"
        height="13.5"
        rx="2.3"
        transform="rotate(45 12 2.4)"
        fill="#F05032"
        fillOpacity="0.28"
        stroke="#F97316"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="8.5" r="1.4" fill="#FED7AA" />
      <circle cx="12" cy="15.5" r="1.4" fill="#FED7AA" />
      <circle cx="15.5" cy="12" r="1.4" fill="#FED7AA" />
      <path
        d="M12 9.9v4.2M12 9.5l2.5 1.6"
        stroke="#FED7AA"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LinuxIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8.4 10.2C8.4 6.2 9.8 3.5 12 3.5s3.6 2.7 3.6 6.7c0 2.3 1.6 4.1 1.6 6.4 0 2.1-2.1 3.7-5.2 3.7s-5.2-1.6-5.2-3.7c0-2.3 1.6-4.1 1.6-6.4Z"
        fill="#27272A"
        stroke="#E4E4E7"
        strokeWidth="1.5"
      />
      <ellipse cx="12" cy="14.5" rx="2.6" ry="3.5" fill="#F4F4F5" />
      <path
        d="m10.7 8.8 1.3 1.1 1.3-1.1"
        stroke="#FACC15"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 20.2h3M13.5 20.2h3"
        stroke="#FACC15"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TerraformIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <polygon points="3.5,4.2 8.7,7.2 8.7,13.2 3.5,10.2" fill="#818CF8" />
      <polygon points="9.6,7.7 14.8,10.7 14.8,16.7 9.6,13.7" fill="#6366F1" />
      <polygon points="15.7,10.7 20.9,7.7 20.9,13.7 15.7,16.7" fill="#A5B4FC" />
      <polygon points="9.6,14.6 14.8,17.6 14.8,22.2 9.6,19.2" fill="#6366F1" />
    </svg>
  );
}

export function PlaywrightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.5 6.5c3.5-1.2 7.2-1.2 10.7 0v6.2c0 3.5-2.4 5.9-5.3 7.3-3-1.4-5.4-3.8-5.4-7.3V6.5Z"
        fill="#10B981"
        fillOpacity="0.24"
        stroke="#34D399"
        strokeWidth="1.5"
      />
      <path
        d="M11.5 5.2c2.8-.9 5.5-.8 8 .3v5.2c0 2.8-1.8 4.8-4 6"
        stroke="#22D3EE"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="8.2" cy="10.8" r="0.9" fill="#A7F3D0" />
      <circle cx="11.5" cy="10.8" r="0.9" fill="#A7F3D0" />
    </svg>
  );
}

export function JupyterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5.2 9.2C6.8 6.5 9.2 5.2 12 5.2s5.2 1.3 6.8 4M18.8 14.8c-1.6 2.7-4 4-6.8 4s-5.2-1.3-6.8-4"
        stroke="#F97316"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="18.2" cy="5.2" r="1.4" fill="#94A3B8" />
      <circle cx="5.4" cy="18.6" r="1.6" fill="#FB923C" />
      <circle cx="6.2" cy="5.5" r="1.1" fill="#CBD5E1" />
    </svg>
  );
}

export function NginxIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <polygon
        points="12,2.4 20.3,7.2 20.3,16.8 12,21.6 3.7,16.8 3.7,7.2"
        fill="#059669"
        fillOpacity="0.25"
        stroke="#34D399"
        strokeWidth="1.5"
      />
      <path
        d="M8.6 16V8l6.8 8V8"
        stroke="#6EE7B7"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SentryIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13.6 4.5a2 2 0 0 0-3.5 0L3.4 16.4a2 2 0 0 0 1.7 3h3.2a6.4 6.4 0 0 0-3.1-4.6m3.9-4.1a10.2 10.2 0 0 1 5.6 8.7h3.8a2 2 0 0 0 1.7-3L13.6 4.5Z"
        stroke="#A78BFA"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInLogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const iconMap: Record<TechIconId, (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  nifi: ApacheNiFiIcon,
  superset: ApacheSupersetIcon,
  kubernetes: KubernetesIcon,
  docker: DockerIcon,
  python: PythonIcon,
  postgresql: PostgreSQLIcon,
  airflow: AirflowIcon,
  kafka: KafkaIcon,
  dbt: DbtIcon,
  spark: SparkIcon,
  react: ReactLogoIcon,
  typescript: TypeScriptIcon,
  django: DjangoIcon,
  flask: FlaskIcon,
  grafana: GrafanaIcon,
  prometheus: PrometheusIcon,
  aws: AwsIcon,
  gitlab: GitLabIcon,
  github: GitHubLogoIcon,
  git: GitIcon,
  linux: LinuxIcon,
  terraform: TerraformIcon,
  playwright: PlaywrightIcon,
  jupyter: JupyterIcon,
  nginx: NginxIcon,
  sentry: SentryIcon,
  linkedin: LinkedInLogoIcon,
};

export function TechLogo({ icon, className = "h-4 w-4", ...rest }: TechLogoProps) {
  const Component = iconMap[icon] ?? PythonIcon;
  return <Component className={className} {...rest} />;
}
