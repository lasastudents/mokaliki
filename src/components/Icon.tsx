import {
  Zap, CircuitBoard, Sun, Fan, Truck, Building2, Gauge, Landmark, RadioTower,
  Factory, Building, Shield, HeartPulse, Flame, Wrench, type LucideProps,
} from "lucide-react";

const icons = {
  Zap, CircuitBoard, Sun, Fan, Truck, Building2, Gauge, Landmark, RadioTower,
  Factory, Building, Shield, HeartPulse, Flame, Wrench,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as keyof typeof icons] ?? Wrench;
  return <Cmp strokeWidth={1.5} {...props} />;
}
