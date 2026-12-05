import logo from "@/assets/logo-dmfs.webp";

export default function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const h = size === "sm" ? 32 : 38;
  return (
    <div className="flex items-center gap-3">
      <img src={logo} alt="" style={{ height: h, width: "auto" }} className="select-none" draggable={false} />
      <div className="hidden sm:flex flex-col leading-none">
        <span className="font-display font-extrabold uppercase text-cis-white text-[17px]" style={{ letterSpacing: "0.04em" }}>DM Football</span>
        <span className="font-display font-bold uppercase text-cis-muted text-[12px] mt-0.5" style={{ letterSpacing: "0.12em" }}>Services</span>
      </div>
    </div>
  );
}
