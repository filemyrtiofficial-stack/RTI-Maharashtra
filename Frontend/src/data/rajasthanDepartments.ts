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
    category: 'RTI Maharashtra General Administration Department',
    items: [
      'RTI Maharashtra General Administration Department',
      'RTI Maharashtra Home Department',
      'RTI Maharashtra Police Department',
      'RTI Maharashtra Law & Judiciary Department',
      'RTI Maharashtra Election Department',
    ]},
  {
    category: 'RTI Maharashtra Finance Department',
    items: [
      'RTI Maharashtra Finance Department',
      'RTI Maharashtra Agriculture, Animal Husbandry, Dairy Development & Fisheries Department',
      'RTI Maharashtra Revenue & Forest Department',
      'RTI Maharashtra Registration & Stamps Department',
    ]},
  {
    category: 'RTI Maharashtra Agriculture, Animal Husbandry, Dairy Development & Fisheries Department',
    items: [
      'RTI Maharashtra School Education & Sports Department',
      'RTI Maharashtra Higher & Technical Education Department',
      'RTI Maharashtra Higher & Technical Education Department',
      'RTI Maharashtra Agriculture, Animal Husbandry, Dairy Development & Fisheries Department',
      'RTI Maharashtra Sports & Youth Services Department',
    ]},
  {
    category: 'RTI Maharashtra Health & Medical Services',
    items: [
      'RTI Maharashtra Medical Education & Drugs Department',
    ]},
  {
    category: 'RTI Maharashtra Infrastructure & Development',
    items: [
      'RTI Maharashtra Public Works Department',
      'RTI Maharashtra Urban Development Department',
      'RTI Maharashtra Transport Department',
      'RTI Maharashtra Rural Development & Panchayat Raj Department',
    ]},
  {
    category: 'RTI Maharashtra Agriculture & Rural Economy',
    items: [
      'RTI Maharashtra Agriculture, Animal Husbandry, Dairy Development & Fisheries Department',
    ]},
  {
    category: 'RTI Maharashtra Industries, Commerce & Tourism',
    items: []
  },
  {
    category: 'RTI Maharashtra Environment & Forest',
    items: []
  },
  {
    category: 'RTI Maharashtra Social Welfare & Employment',
    items: []
  },
  {
    category: 'RTI Maharashtra Information Technology & Culture',
    items: [
      'RTI Maharashtra Information Technology Department',
      'RTI Maharashtra Information & Public Relations Department',
    ]}];

// Export for Rajasthan (using Maharashtra structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

