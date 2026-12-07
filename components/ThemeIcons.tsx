import React from 'react';
import Svg, { Path, Rect, Circle, G } from 'react-native-svg';

type IconProps = { size?: number; color?: string };

/** A strip of film frames represents experience and lesson progress. */
export function FilmstripIcon({ size = 24, color = '#382A5B' }: IconProps) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="2" />
    <Path d="M8 3v18M16 3v18M3 8h5m8 0h5M3 16h5m8 0h5" stroke={color} strokeWidth="2" />
  </Svg>;
}

/** Speech/tongue-inspired mark used for the remaining speaking attempts. */
export function TongueIcon({ size = 24, color = '#382A5B' }: IconProps) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v7A3.5 3.5 0 0 1 16.5 16H13l-4.5 5v-5h-1A3.5 3.5 0 0 1 4 12.5z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    <Path d="M9 10c1.2 1.4 4.8 1.4 6 0v2a3 3 0 0 1-6 0z" fill={color} />
  </Svg>;
}

/** Clapperboard motif represents the daily learning streak. */
export function ClapperboardIcon({ size = 24, color = '#382A5B' }: IconProps) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9h18v12H3zM3 9l1.5-6H22l-1.5 6z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    <Path d="m7 3 3 6m4-6 3 6m-9 5h2m3 0h2m-7 4h2m3 0h2" stroke={color} strokeWidth="2" />
  </Svg>;
}
