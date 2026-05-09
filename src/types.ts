/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AlertStatus {
  NONE = 'NONE',
  EMERGENCY = 'EMERGENCY',
}

export interface UserProfile {
  id: string;
  username: string;
  peak: number;
  duration: number;
  createdAt: number;
}

export interface DeviceLogs {
  lastUser: string;
  lastAction: string;
  lastPeak: number;
  lastDuration: number;
  relayState: boolean;
  heartbeat: number;
  matchConfidence: number;
}

export interface AlertState {
  status: AlertStatus;
  timestamp: number;
}

export interface EnrollmentState {
  active: boolean;
  name: string;
  progress: number;
}

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}
