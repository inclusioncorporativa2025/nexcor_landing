"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import type { ServiceGroup } from "@/lib/services";
import "./ServiceCard.css";

type ServiceCardProps = {
  service: ServiceGroup;
};

type ActiveItem = {
  key: string;
  top: number;
  left: number;
  width: number;
  height: number;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<ActiveItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showHighlight = useCallback((item: HTMLLIElement) => {
    const rect = item.getBoundingClientRect();
    const next: ActiveItem = {
      key: item.dataset.item ?? "",
      top: Math.round(rect.top),
      left: Math.round(rect.left),
      width: Math.round(rect.width),
      height: Math.round(rect.height),
    };

    setActiveItem((current) => {
      if (
        current?.key === next.key &&
        current.top === next.top &&
        current.left === next.left &&
        current.width === next.width &&
        current.height === next.height
      ) {
        return current;
      }

      return next;
    });
  }, []);

  const hideHighlight = useCallback(() => {
    setActiveItem(null);
  }, []);

  const handleListFocusOut = useCallback(
    (event: FocusEvent<HTMLUListElement>) => {
      const next = event.relatedTarget;
      if (next instanceof Node && event.currentTarget.contains(next)) {
        return;
      }
      hideHighlight();
    },
    [hideHighlight]
  );

  const handleListMouseOver = useCallback(
    (event: MouseEvent<HTMLUListElement>) => {
      const item = (event.target as HTMLElement).closest("li[data-item]");
      if (item instanceof HTMLLIElement) {
        showHighlight(item);
      }
    },
    [showHighlight]
  );

  const handleListFocusIn = useCallback(
    (event: FocusEvent<HTMLUListElement>) => {
      const item = (event.target as HTMLElement).closest("li[data-item]");
      if (item instanceof HTMLLIElement) {
        showHighlight(item);
      }
    },
    [showHighlight]
  );

  const hoverOverlay =
    mounted &&
    createPortal(
      <div
        className={`service-card__hover-layer${activeItem ? " service-card__hover-layer--visible" : ""}`}
        aria-hidden="true"
      >
        <span
          className={`service-card__highlight${activeItem ? " service-card__highlight--visible" : ""}`}
          style={
            activeItem
              ? {
                  top: `${activeItem.top}px`,
                  height: `${activeItem.height}px`,
                }
              : undefined
          }
        />
        {activeItem ? (
          <span
            className="service-card__hover-label"
            style={{
              top: `${activeItem.top}px`,
              left: `${activeItem.left}px`,
              width: `${activeItem.width}px`,
              height: `${activeItem.height}px`,
            }}
          >
            {activeItem.key}
          </span>
        ) : null}
      </div>,
      document.body
    );

  return (
    <>
      {hoverOverlay}

      <article
        className={`service-card${open ? " service-card--open" : ""}`}
        id={service.id}
        onClick={() => {
          if (window.matchMedia("(hover: none)").matches) {
            setOpen((current) => !current);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((current) => !current);
          }
        }}
        tabIndex={0}
        aria-expanded={open}
      >
        <div className="service-card__head">
          <span className="service-card__index">({service.index}.)</span>
          <h3 className="service-card__title">{service.title}</h3>
        </div>

        <div className="service-card__panel">
          <span className="service-card__shine" aria-hidden="true" />
          <ul
            className="service-card__list"
            onMouseOver={handleListMouseOver}
            onMouseLeave={hideHighlight}
            onFocusCapture={handleListFocusIn}
            onBlurCapture={handleListFocusOut}
          >
            {service.items.map((item) => {
              const isActive = activeItem?.key === item;

              return (
                <li key={item} data-item={item} tabIndex={0}>
                  <span
                    className={`service-card__list-label${isActive ? " service-card__list-label--hidden" : ""}`}
                  >
                    {item}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </article>
    </>
  );
}
