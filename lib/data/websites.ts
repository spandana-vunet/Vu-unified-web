export type Website = {
  id: string
  name: string
  url: string
  category: Category
  logoUrl: string
  clickCount: number
  orderIndex: number
}

export type Category = 
  | 'Dev'
  | 'Monitoring'
  | 'Tools'
  | 'Infrastructure'
  | 'Communication'
  | 'Productivity'
  | 'Design'
  | 'CI/CD'

export const CATEGORIES = [
  'All',
  'Dev',
  'Monitoring',
  'Tools',
  'Infrastructure',
  'Communication',
  'Productivity',
  'Design',
  'CI/CD',
] as const

export const websites: Website[] = [
  {
    id: '1',
    name: 'GitHub',
    url: 'https://github.com',
    category: 'Dev',
    logoUrl: 'https://www.google.com/s2/favicons?domain=github.com&sz=64',
    clickCount: 0,
    orderIndex: 0,
  },
  {
    id: '2',
    name: 'GitLab',
    url: 'https://gitlab.com',
    category: 'Dev',
    logoUrl: 'https://www.google.com/s2/favicons?domain=gitlab.com&sz=64',
    clickCount: 0,
    orderIndex: 1,
  },
  {
    id: '3',
    name: 'Jira',
    url: 'https://atlassian.com/software/jira',
    category: 'Tools',
    logoUrl: 'https://www.google.com/s2/favicons?domain=atlassian.com&sz=64',
    clickCount: 0,
    orderIndex: 2,
  },
  {
    id: '4',
    name: 'Confluence',
    url: 'https://confluence.atlassian.com',
    category: 'Tools',
    logoUrl: 'https://www.google.com/s2/favicons?domain=atlassian.com&sz=64',
    clickCount: 0,
    orderIndex: 3,
  },
  {
    id: '5',
    name: 'Grafana',
    url: 'https://grafana.com',
    category: 'Monitoring',
    logoUrl: 'https://www.google.com/s2/favicons?domain=grafana.com&sz=64',
    clickCount: 0,
    orderIndex: 4,
  },
  {
    id: '6',
    name: 'Datadog',
    url: 'https://datadoghq.com',
    category: 'Monitoring',
    logoUrl: 'https://www.google.com/s2/favicons?domain=datadoghq.com&sz=64',
    clickCount: 0,
    orderIndex: 5,
  },
  {
    id: '7',
    name: 'PagerDuty',
    url: 'https://pagerduty.com',
    category: 'Monitoring',
    logoUrl: 'https://www.google.com/s2/favicons?domain=pagerduty.com&sz=64',
    clickCount: 0,
    orderIndex: 6,
  },
  {
    id: '8',
    name: 'Sentry',
    url: 'https://sentry.io',
    category: 'Monitoring',
    logoUrl: 'https://www.google.com/s2/favicons?domain=sentry.io&sz=64',
    clickCount: 0,
    orderIndex: 7,
  },
  {
    id: '9',
    name: 'Slack',
    url: 'https://slack.com',
    category: 'Communication',
    logoUrl: 'https://www.google.com/s2/favicons?domain=slack.com&sz=64',
    clickCount: 0,
    orderIndex: 8,
  },
  {
    id: '10',
    name: 'Notion',
    url: 'https://notion.so',
    category: 'Productivity',
    logoUrl: 'https://www.google.com/s2/favicons?domain=notion.so&sz=64',
    clickCount: 0,
    orderIndex: 9,
  },
  {
    id: '11',
    name: 'Linear',
    url: 'https://linear.app',
    category: 'Tools',
    logoUrl: 'https://www.google.com/s2/favicons?domain=linear.app&sz=64',
    clickCount: 0,
    orderIndex: 10,
  },
  {
    id: '12',
    name: 'Figma',
    url: 'https://figma.com',
    category: 'Design',
    logoUrl: 'https://www.google.com/s2/favicons?domain=figma.com&sz=64',
    clickCount: 0,
    orderIndex: 11,
  },
  {
    id: '13',
    name: 'Vercel',
    url: 'https://vercel.com',
    category: 'Dev',
    logoUrl: 'https://www.google.com/s2/favicons?domain=vercel.com&sz=64',
    clickCount: 0,
    orderIndex: 12,
  },
  {
    id: '14',
    name: 'AWS Console',
    url: 'https://console.aws.amazon.com',
    category: 'Infrastructure',
    logoUrl: 'https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=64',
    clickCount: 0,
    orderIndex: 13,
  },
  {
    id: '15',
    name: 'GCP Console',
    url: 'https://console.cloud.google.com',
    category: 'Infrastructure',
    logoUrl: 'https://www.google.com/s2/favicons?domain=google.com&sz=64',
    clickCount: 0,
    orderIndex: 14,
  },
  {
    id: '16',
    name: 'Postman',
    url: 'https://postman.com',
    category: 'Dev',
    logoUrl: 'https://www.google.com/s2/favicons?domain=postman.com&sz=64',
    clickCount: 0,
    orderIndex: 15,
  },
  {
    id: '17',
    name: 'Swagger',
    url: 'https://swagger.io',
    category: 'Dev',
    logoUrl: 'https://www.google.com/s2/favicons?domain=swagger.io&sz=64',
    clickCount: 0,
    orderIndex: 16,
  },
  {
    id: '18',
    name: 'Kibana',
    url: 'https://elastic.co/kibana',
    category: 'Monitoring',
    logoUrl: 'https://www.google.com/s2/favicons?domain=elastic.co&sz=64',
    clickCount: 0,
    orderIndex: 17,
  },
  {
    id: '19',
    name: 'Jenkins',
    url: 'https://jenkins.io',
    category: 'CI/CD',
    logoUrl: 'https://www.google.com/s2/favicons?domain=jenkins.io&sz=64',
    clickCount: 0,
    orderIndex: 18,
  },
  {
    id: '20',
    name: 'Terraform',
    url: 'https://terraform.io',
    category: 'Infrastructure',
    logoUrl: 'https://www.google.com/s2/favicons?domain=terraform.io&sz=64',
    clickCount: 0,
    orderIndex: 19,
  },
]
