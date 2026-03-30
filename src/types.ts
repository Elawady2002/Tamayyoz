/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScreenState = 'WELCOME' | 'LOGIN' | 'FORGOT_PASSWORD' | 'ONBOARDING' | 'PENDING' | 'DASHBOARD';

export interface OnboardingData {
    fullName: string;
    phone: string;
    country: string;
    levels: string[];
    levelDetails: Record<string, string>;
    cv: File | null;
    introVideoUrl: string;
}

export interface Lesson {
    id: string;
    title: string;
    duration: string;
    type: string;
}

export interface Section {
    section: string;
    lessons: Lesson[];
}

export interface Course {
    id: number;
    title: string;
    students: number;
    price: string;
    revenue: string;
    status: string;
    progress: number;
    img: string;
}
