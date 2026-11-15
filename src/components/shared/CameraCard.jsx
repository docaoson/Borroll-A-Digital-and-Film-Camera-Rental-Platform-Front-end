import { useState } from "react";
import { catalogService } from "../../services/catalogService";

export function formatCameraType(type) {
  switch (type) {
    case "FILM":
      return "Máy ảnh Film";
    case "DIGITAL":
      return "Máy ảnh Digital";
    case "INSTANT":
      return "Máy chụp lấy liền";
    default:
      return type || "Thiết bị";
  }
}

export function FavoriteToggle({ modelId, isFavorite, onToggle }) {
  const [pending, setPending] = useState(false);

  const handleClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (pending || !modelId || !onToggle) return;
    setPending(true);
    try {
      await onToggle(modelId, !isFavorite);
    } finally {
      setPending(false);
    }
  };

  return (
    <button
      type="button"
      className={`favorite-toggle ${isFavorite ? "active" : ""}`}
      onClick={handleClick}
      aria-label={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
      disabled={pending}
      title={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
    >
      {pending ? "…" : isFavorite ? "♥" : "♡"}
    </button>
  );
}

export function CameraCardSkeleton() {
  return (
    <div className="camera-card camera-card-skeleton" aria-hidden="true">
      <div className="skeleton-image" />
      <div className="camera-body">
        <div className="skeleton-line skeleton-meta" />
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-line skeleton-desc" />
        <div className="skeleton-line skeleton-footer" />
      </div>
    </div>
  );
}

export default function CameraCard({
  camera,
  index = 99,
  badgeCategoryName,
  onSelect,
  onToggleFavorite,
}) {
  const hasBranches =
    Array.isArray(camera.availableAtBranches) &&
    camera.availableAtBranches.length > 0;

  const displayBadge =
    badgeCategoryName ||
    camera.category?.name ||
    formatCameraType(camera.cameraType) ||
    "Máy ảnh";

  return (
    <article
      className="camera-card collection-card clickable-card"
      onMouseEnter={() => catalogService.prefetchModelBySlug(camera.slug)}
      onFocus={() => catalogService.prefetchModelBySlug(camera.slug)}
      onClick={() => onSelect && onSelect(camera.slug)}
    >
      {/* THUMBNAIL */}
      <div className="camera-card-media">
        {camera.thumbnailUrl ? (
          <img
            src={camera.thumbnailUrl}
            alt={camera.name}
            className="camera-card-image"
            loading={index < 4 ? "eager" : "lazy"}
            fetchPriority={index < 4 ? "high" : "low"}
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const fallback = e.currentTarget.parentElement?.querySelector(
                ".camera-image-fallback",
              );
              if (fallback) fallback.classList.remove("hidden");
            }}
          />
        ) : null}
        <div
          className={`camera-image-fallback ${
            camera.thumbnailUrl ? "hidden" : ""
          }`}
        >
          <span className="fallback-category">
            {camera.category?.name || "Máy ảnh"}
          </span>
        </div>

        {/* Floating Favorite Button on Image Corner */}
        {onToggleFavorite ? (
          <div
            className="card-favorite-wrapper"
            onClick={(e) => e.stopPropagation()}
          >
            <FavoriteToggle
              modelId={camera.id}
              isFavorite={Boolean(camera.isFavorite)}
              onToggle={onToggleFavorite}
            />
          </div>
        ) : null}

        {/* Category Badge overlay on bottom-left of image */}
        <div className="camera-card-overlay-badge">{displayBadge}</div>
      </div>

      {/* CARD BODY */}
      <div className="camera-body">
        <h3 className="camera-card-title" title={camera.name}>
          {camera.name}
        </h3>

        {/* Neat Specs Chips */}
        <div className="camera-meta-tags">
          {camera.brand?.name && (
            <span className="camera-meta-chip brand-chip">
              {camera.brand.name}
            </span>
          )}
          {camera.filmFormat && (
            <span
              className="camera-meta-chip format-chip"
              title={camera.filmFormat}
            >
              {camera.filmFormat.length > 25
                ? `${camera.filmFormat.slice(0, 22)}...`
                : camera.filmFormat}
            </span>
          )}
          {camera.mount && (
            <span className="camera-meta-chip mount-chip" title={camera.mount}>
              Ngàm{" "}
              {camera.mount.length > 20
                ? `${camera.mount.slice(0, 18)}...`
                : camera.mount}
            </span>
          )}
        </div>

        {Array.isArray(camera.availableAtBranches) ? (
          <div className="camera-availability-row">
            {hasBranches ? (
              <span className="status-badge success">
                ● Sẵn sàng thuê ({camera.availableAtBranches.length} kho)
              </span>
            ) : (
              <span className="status-badge neutral">○ Đang cập nhật kho</span>
            )}
          </div>
        ) : null}

        <div className="camera-footer">
          <div className="camera-price-block">
            <span className="price-label">Giá thuê theo ngày</span>
            <strong className="camera-price">
              {camera.pricePerDay
                ? `${camera.pricePerDay.toLocaleString("vi-VN")} ₫`
                : "Liên hệ"}
              {camera.pricePerDay ? <small>/ngày</small> : null}
            </strong>
            {camera.deposit ? (
              <span className="camera-deposit-hint">
                Cọc: {camera.deposit.toLocaleString("vi-VN")} ₫
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
