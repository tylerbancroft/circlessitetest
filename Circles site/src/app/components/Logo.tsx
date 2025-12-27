import svgPaths from "../../imports/svg-qokj7gmzlo";

type LogoProps = {
  variant?: 'mint' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg';
};

export function Logo({ variant = 'mint', size = 'md' }: LogoProps) {
  const colors = {
    mint: '#7EDAB5',
    white: '#E9E7E2',
    dark: '#1B1B1B'
  };
  
  const sizes = {
    sm: 'w-[48px] h-[42px]',
    md: 'w-[80px] h-[70px]',
    lg: 'w-[121px] h-[105px]'
  };

  return (
    <div className={sizes[size]}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 121 105.324">
        <g clipPath="url(#clip0_logo)" id="Layer_1">
          <path d={svgPaths.p3ab12a00} fill={colors[variant]} id="Vector" />
          <path d={svgPaths.p1c834b00} fill={colors[variant]} id="Vector_2" />
          <path d={svgPaths.p1ea82000} fill={colors[variant]} id="Vector_3" />
          <path d={svgPaths.p37ec5c70} fill={colors[variant]} id="Vector_4" />
          <path d={svgPaths.p37f69100} fill={colors[variant]} id="Vector_5" />
          <path d={svgPaths.p13aabd00} fill={colors[variant]} id="Vector_6" />
          <path d={svgPaths.p1296f800} fill={colors[variant]} id="Vector_7" />
          <path d={svgPaths.pb4b2020} fill={colors[variant]} id="Vector_8" />
        </g>
        <defs>
          <clipPath id="clip0_logo">
            <rect fill="white" height="105.324" width="121" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}
