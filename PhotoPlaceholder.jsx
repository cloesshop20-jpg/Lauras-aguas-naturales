import { Camera } from "lucide-react";

/**
 * Marcador visual para fotografías reales pendientes de reemplazar.
 * Reemplaza esto por <img src="/images/..." alt="..." /> cuando
 * tengas tus fotografías profesionales.
 */
export default function PhotoPlaceholder({ label, className = "", droplet = false }) {
  return (
    <div
      className={`photo-placeholder ${droplet ? "rounded-droplet" : "rounded-3xl"} ${className}`}
      role="img"
      aria-label={`Espacio para fotografía: ${label}`}
    >
      <div className="flex flex-col items-center gap-2">
        <Camera size={28} strokeWidth={1.5} />
        <span>{label}</span>
      </div>
    </div>
  );
}
