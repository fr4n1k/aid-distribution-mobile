/**
 * Represents a beneficiary in a distribution
 */
export interface Beneficiary {
  /** Unique identifier for the beneficiary */
  id: string;
  /** Full name of the beneficiary */
  name: string;
}

/**
 * Possible status values for a distribution
 */
export type DistributionStatus = 'Planned' | 'In Progress' | 'Completed' | 'Cancelled';

/**
 * Represents a humanitarian aid distribution
 */
export interface Distribution {
  /** Unique identifier for the distribution */
  id: string;
  /** Geographic region where the distribution takes place */
  region: string;
  /** ISO date string of when the distribution occurs */
  date: string;
  /** Current status of the distribution */
  status: DistributionStatus;
  /** Total number of beneficiaries */
  beneficiaries: number;
  /** Type of aid being distributed (e.g., 'Food', 'Medical Supplies') */
  aidType: string;
  /** Method of delivery (e.g., 'Direct', 'Partner Organization') */
  deliveryChannel: string;
  /** Optional list of individual beneficiaries */
  beneficiaryList?: Beneficiary[];
}
