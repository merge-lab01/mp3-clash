import React from 'react';

export type CardElevation = 'low' | 'medium' | 'high';
export type CardPadding = 'small' | 'medium' | 'large';
export interface CardProps {
    children: React.ReactNode;
    elevation?: CardElevation;
    padding?: CardPadding;
    className?: string;
}