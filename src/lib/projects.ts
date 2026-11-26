import { assetPath } from './paths';
export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

// 展示位置示意，请替换为真实作品。
const projects: Project[] = [
  {
    "id": 1,
    "slug": "project-1",
    "title": "项目一 · 待填写",
    "type": "作品占位",
    "role": "个人职责待填写",
    "tech": [
      "方向待填写",
      "内容待补充"
    ],
    "description": "这里将介绍项目的背景、目标与成果。目前为占位内容。",
    "overview": "这是作品详情页的占位内容。请替换为项目名称、背景、需要解决的问题与最终成果。",
    "architecture": "在这里介绍项目采用的方法、设计思路或研究过程。",
    "implementation": "在这里补充实施过程、关键挑战与收获。",
    "stats": [
      {
        "value": "待填写",
        "label": "项目时间"
      },
      {
        "value": "待填写",
        "label": "个人职责"
      },
      {
        "value": "待填写",
        "label": "项目成果"
      }
    ],
    "myRole": [
      "你在项目中承担的工作待填写。",
      "关键方法或贡献待填写。",
      "成果与收获待填写。"
    ],
    "images": [
      "/placeholders/project-1.svg"
    ],
    "hoverImage": "/placeholders/project-1.svg",
    "github": "",
    "liveUrl": ""
  },
  {
    "id": 2,
    "slug": "project-2",
    "title": "项目二 · 待填写",
    "type": "作品占位",
    "role": "个人职责待填写",
    "tech": [
      "方向待填写",
      "内容待补充"
    ],
    "description": "这里将介绍项目的背景、目标与成果。目前为占位内容。",
    "overview": "这是作品详情页的占位内容。请替换为项目名称、背景、需要解决的问题与最终成果。",
    "architecture": "在这里介绍项目采用的方法、设计思路或研究过程。",
    "implementation": "在这里补充实施过程、关键挑战与收获。",
    "stats": [
      {
        "value": "待填写",
        "label": "项目时间"
      },
      {
        "value": "待填写",
        "label": "个人职责"
      },
      {
        "value": "待填写",
        "label": "项目成果"
      }
    ],
    "myRole": [
      "你在项目中承担的工作待填写。",
      "关键方法或贡献待填写。",
      "成果与收获待填写。"
    ],
    "images": [
      "/placeholders/project-2.svg"
    ],
    "hoverImage": "/placeholders/project-2.svg",
    "github": "",
    "liveUrl": ""
  },
  {
    "id": 3,
    "slug": "project-3",
    "title": "项目三 · 待填写",
    "type": "作品占位",
    "role": "个人职责待填写",
    "tech": [
      "方向待填写",
      "内容待补充"
    ],
    "description": "这里将介绍项目的背景、目标与成果。目前为占位内容。",
    "overview": "这是作品详情页的占位内容。请替换为项目名称、背景、需要解决的问题与最终成果。",
    "architecture": "在这里介绍项目采用的方法、设计思路或研究过程。",
    "implementation": "在这里补充实施过程、关键挑战与收获。",
    "stats": [
      {
        "value": "待填写",
        "label": "项目时间"
      },
      {
        "value": "待填写",
        "label": "个人职责"
      },
      {
        "value": "待填写",
        "label": "项目成果"
      }
    ],
    "myRole": [
      "你在项目中承担的工作待填写。",
      "关键方法或贡献待填写。",
      "成果与收获待填写。"
    ],
    "images": [
      "/placeholders/project-3.svg"
    ],
    "hoverImage": "/placeholders/project-3.svg",
    "github": "",
    "liveUrl": ""
  }
].map((project) => ({ ...project, images: project.images.map(assetPath), hoverImage: assetPath(project.hoverImage) }));
export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
