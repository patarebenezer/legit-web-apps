export interface IProps {
  children: React.ReactNode;
  className?: string;
  strikethrough?: boolean;
  type?: 'black' | 'bold' | 'medium' | 'regular';
  variant:
    | 'white/100'
    | 'white/80'
    | 'white/70'
    | 'white/60'
    | 'white/50'
    | 'white/30'
    | 'electric-violet/400'
    | 'radical-red/400'
    | 'radical-red/600'
    | 'dandelion/400'
    | 'dandelion/500'
    | 'scl-green/100'
    | 'red-monza-tint-shades/300'
    | 'cancel';
  style?: React.CSSProperties;
}
