/**
 * Maharashtra Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Maharashtra)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI Maharashtra General Administration & Home',
    items: [
      'RTI Maharashtra General Administration Department',
      'RTI Maharashtra General Administration (Services) Department',
      'RTI Maharashtra Home Department',
      'RTI Maharashtra Police Department',
      'RTI Maharashtra Law & Judiciary Department',
      'RTI Maharashtra Law & Judiciary (Legal Affairs) Department',
      'RTI Maharashtra Parliamentary Affairs Department',
      'RTI Maharashtra Election Department',
    ]
  },
  {
    category: 'RTI Maharashtra Finance & Revenue',
    items: [
      'RTI Maharashtra Finance Department',
      'RTI Maharashtra Planning Department',
      'RTI Maharashtra Statistics Department',
      'RTI Maharashtra Revenue & Forest Department',
      'RTI Maharashtra Registration & Stamps Department',
      'RTI Maharashtra Sales Tax Department',
    ]
  },
  {
    category: 'RTI Maharashtra Education & Employment',
    items: [
      'RTI Maharashtra School Education Department',
      'RTI Maharashtra Higher & Technical Education Department',
      'RTI Maharashtra Skill Development, Employment & Entrepreneurship Department',
      'RTI Maharashtra Labour Department',
      'RTI Maharashtra School Education & Sports Department',
    ]
  },
  {
    category: 'RTI Maharashtra Health & Medical',
    items: [
      'RTI Maharashtra Medical Education & Drugs Department',
      'RTI Maharashtra Public Health Department',
    ]
  },
  {
    category: 'RTI Maharashtra Water, Energy & Housing',
    items: [
      'RTI Maharashtra Water Resources Department',
      'RTI Maharashtra Energy Department',
      'RTI Maharashtra Housing Department',
      'RTI Maharashtra Public Works Department',
      'RTI Maharashtra Urban Development Department',
      'RTI Maharashtra Transport Department',
      'RTI Maharashtra Rural Development & Panchayat Raj Department',
    ]
  },
  {
    category: 'RTI Maharashtra Agriculture & Allied',
    items: [
      'RTI Maharashtra Agriculture, Animal Husbandry, Dairy Development & Fisheries Department',
      'RTI Maharashtra Fisheries Department',
      'RTI Maharashtra Co-operation Department',
      'RTI Maharashtra Forest Department',
    ]
  },
  {
    category: 'RTI Maharashtra Social Welfare & Development',
    items: [
      'RTI Maharashtra Social Justice & Special Assistance Department',
      'RTI Maharashtra Women & Child Development Department',
      'RTI Maharashtra Tribal Development Department',
      'RTI Maharashtra Minority Development Department',
      'RTI Maharashtra Sports & Youth Services Department',
    ]
  },
  {
    category: 'RTI Maharashtra Information, Culture & Heritage',
    items: [
      'RTI Maharashtra Information Technology Department',
      'RTI Maharashtra Information & Public Relations Department',
      'RTI Maharashtra Tourism & Cultural Affairs Department',
      'RTI Maharashtra Archives Department',
      'RTI Maharashtra Marathi Language Department',
    ]
  },
  {
    category: 'RTI Maharashtra Disaster & Relief',
    items: [
      'RTI Maharashtra Disaster Management Department',
      'RTI Maharashtra Relief & Rehabilitation Department',
    ]
  },
];

// Export for Rajasthan (using Maharashtra structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

