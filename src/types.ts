/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WorkPlace {
  year: string;
  school: string;
  location: string;
  role: string;
  details: string[];
}

export interface SkillItem {
  title: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface BookingDetails {
  date: string;
  time: string;
  name: string;
  phone: string;
  topic: string;
}
