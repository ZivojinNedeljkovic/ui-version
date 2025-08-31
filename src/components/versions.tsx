import {
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type TVersion = {
  label: string;
  Component: ReactNode;
};

type VersionsProps = {
  versions: TVersion[];
  defaultVersionIndex?: number;
  versionBadge?: {
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
    popoverProps?: ComponentProps<typeof Popover>;
    popoverContentProps?: ComponentProps<typeof PopoverContent>;
    buttonProps?: ComponentProps<"button">;
  };
};

export function Versions({
  versions,
  defaultVersionIndex = 0,
  versionBadge,
}: VersionsProps) {
  const [selectedVersion, setSelectedVersion] = useState(defaultVersionIndex);
  const [selectRef, setSelectRef] = useState<HTMLButtonElement | null>(null);

  useEffect(() => {
    selectRef?.blur();
  }, [selectRef]);

  const handelChangeVersion = (version: string) => {
    setSelectedVersion(parseInt(version));
  };

  return (
    <Popover
      {...versionBadge?.popoverProps}
      open={versionBadge?.popoverProps?.open ?? true}
    >
      <PopoverTrigger asChild>
        {versions[selectedVersion].Component}
      </PopoverTrigger>
      <PopoverContent
        {...versionBadge?.popoverContentProps}
        side={versionBadge?.side ?? versionBadge?.popoverContentProps?.side}
        align={versionBadge?.align ?? versionBadge?.popoverContentProps?.align}
      >
        <Select
          value={selectedVersion.toString()}
          onValueChange={handelChangeVersion}
        >
          <SelectTrigger ref={setSelectRef}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {versions.map(({ label }, i) => (
                <SelectItem value={i.toString()} key={i}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </PopoverContent>
    </Popover>
  );
}
