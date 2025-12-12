import React from 'react';
import { motion } from 'motion/react';
import { translations, Language } from '../utils/translations';

const eventImages = [
    "https://images.unsplash.com/photo-1616050068549-313fb5b5b8b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWF0ZXVyJTIwYXN0cm9ub215JTIwc3RhciUyMHBhcnR5JTIwdGVsZXNjb3BlcyUyMHBlb3BsZSUyMG5pZ2h0fGVufDF8fHx8MTc2NTQ5MTI1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1709302491185-ea08b2cfe682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMG5ld3MlMjBjb3NtaWMlMjBwcmVzZW50YXRpb24lMjBtaW5pbWFsaXN0JTIwYWJzdHJhY3R8ZW58MXx8fHwxNzY1NDkxMjU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1764092890777-138e7fa6d263?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmFpbCUyMHN1bnNldCUyMGhpbGxzJTIwc2lsaG91ZXR0ZXxlbnwxfHx8fDE3NjU0OTEyNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
];

interface EventsProps {
  lang: Language;
}

export const Events: React.FC<EventsProps> = ({ lang }) => {
    return null;
};
