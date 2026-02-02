
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  slug: string;
  image: string;
  keywords: string[];
}

export interface Value {
  title: string;
  description: string;
}

export enum EventType {
  Wedding = 'Wedding',
  Corporate = 'Corporate',
  Birthday = 'Birthday',
  Exhibition = 'Exhibition',
  Other = 'Other'
}