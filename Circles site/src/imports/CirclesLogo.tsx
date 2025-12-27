import svgPaths from "./svg-f6cyclwf4w";
import clsx from "clsx";
type LayerProps = {
  additionalClassNames?: string;
};

function Layer({ children, additionalClassNames = "" }: React.PropsWithChildren<LayerProps>) {
  return (
    <div className={clsx("absolute h-[177.7px] top-[379px] translate-x-[-50%] w-[204.355px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 204.355 177.7">
        {children}
      </svg>
    </div>
  );
}

export default function CirclesLogo() {
  return (
    <div className="bg-[#4f4f4f] relative size-full" data-name="Circles Logo">
      <div className="absolute contents left-[136px] top-[379px]">
        <Layer additionalClassNames="left-[calc(50%-301.82px)]">
          <g clipPath="url(#clip0_3_702)" id="Layer_1">
            <path d={svgPaths.p202e7000} fill="var(--fill-0, #1B1B1B)" id="Vector" />
            <path d={svgPaths.p1aee46f0} fill="var(--fill-0, #1B1B1B)" id="Vector_2" />
            <path d={svgPaths.pc42d700} fill="var(--fill-0, #1B1B1B)" id="Vector_3" />
            <path d={svgPaths.p26972a80} fill="var(--fill-0, #1B1B1B)" id="Vector_4" />
            <path d={svgPaths.pdfe3300} fill="var(--fill-0, #1B1B1B)" id="Vector_5" />
            <path d={svgPaths.p249b8800} fill="var(--fill-0, #1B1B1B)" id="Vector_6" />
            <path d={svgPaths.p15229d00} fill="var(--fill-0, #1B1B1B)" id="Vector_7" />
            <path d={svgPaths.p13f61e70} fill="var(--fill-0, #1B1B1B)" id="Vector_8" />
          </g>
          <defs>
            <clipPath id="clip0_3_702">
              <rect fill="white" height="177.7" width="204.355" />
            </clipPath>
          </defs>
        </Layer>
        <p className="absolute font-['Test_Pitch_Sans:Semibold',sans-serif] inset-[60.18%_68.43%_35%_12.59%] leading-[1.12] not-italic text-[#1b1b1b] text-[46.861px] text-nowrap tracking-[0.4686px] uppercase">Circles</p>
      </div>
      <div className="absolute contents left-[437px] top-[379px]">
        <Layer additionalClassNames="left-[calc(50%-0.82px)]">
          <g clipPath="url(#clip0_3_682)" id="Layer_1">
            <path d={svgPaths.p202e7000} fill="var(--fill-0, #7EDAB5)" id="Vector" />
            <path d={svgPaths.p1aee46f0} fill="var(--fill-0, #7EDAB5)" id="Vector_2" />
            <path d={svgPaths.pc42d700} fill="var(--fill-0, #7EDAB5)" id="Vector_3" />
            <path d={svgPaths.p26972a80} fill="var(--fill-0, #7EDAB5)" id="Vector_4" />
            <path d={svgPaths.pdfe3300} fill="var(--fill-0, #7EDAB5)" id="Vector_5" />
            <path d={svgPaths.p249b8800} fill="var(--fill-0, #7EDAB5)" id="Vector_6" />
            <path d={svgPaths.p15229d00} fill="var(--fill-0, #7EDAB5)" id="Vector_7" />
            <path d={svgPaths.p13f61e70} fill="var(--fill-0, #7EDAB5)" id="Vector_8" />
          </g>
          <defs>
            <clipPath id="clip0_3_682">
              <rect fill="white" height="177.7" width="204.355" />
            </clipPath>
          </defs>
        </Layer>
        <p className="absolute font-['Test_Pitch_Sans:Semibold',sans-serif] inset-[60.18%_40.56%_35%_40.46%] leading-[1.12] not-italic text-[46.861px] text-nowrap text-white tracking-[0.4686px] uppercase">Circles</p>
      </div>
      <div className="absolute contents left-[738px] top-[379px]">
        <Layer additionalClassNames="left-[calc(50%+300.18px)]">
          <g clipPath="url(#clip0_3_692)" id="Layer_1">
            <path d={svgPaths.p202e7000} fill="var(--fill-0, white)" id="Vector" />
            <path d={svgPaths.p1aee46f0} fill="var(--fill-0, white)" id="Vector_2" />
            <path d={svgPaths.pc42d700} fill="var(--fill-0, white)" id="Vector_3" />
            <path d={svgPaths.p26972a80} fill="var(--fill-0, white)" id="Vector_4" />
            <path d={svgPaths.pdfe3300} fill="var(--fill-0, white)" id="Vector_5" />
            <path d={svgPaths.p249b8800} fill="var(--fill-0, white)" id="Vector_6" />
            <path d={svgPaths.p15229d00} fill="var(--fill-0, white)" id="Vector_7" />
            <path d={svgPaths.p13f61e70} fill="var(--fill-0, white)" id="Vector_8" />
          </g>
          <defs>
            <clipPath id="clip0_3_692">
              <rect fill="white" height="177.7" width="204.355" />
            </clipPath>
          </defs>
        </Layer>
        <p className="absolute font-['Test_Pitch_Sans:Semibold',sans-serif] inset-[60.18%_12.69%_35%_68.33%] leading-[1.12] not-italic text-[46.861px] text-nowrap text-white tracking-[0.4686px] uppercase">Circles</p>
      </div>
    </div>
  );
}