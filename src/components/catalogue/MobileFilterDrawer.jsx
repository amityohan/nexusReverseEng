import { useEffect, useRef } from 'react';
import FilterSidebar from './FilterSidebar';

export default function MobileFilterDrawer({ isOpen, onClose, sidebarProps }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss when closedby="any" is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="nexora-drawer-dialog nexora-drawer-left"
      aria-labelledby="mobile-filters-title"
      onClose={onClose}
      {...{ closedby: 'any' }}
    >
      <div className="drawer-shell">
        <div className="drawer-top">
          <h1 id="mobile-filters-title" className="drawer-heading">
            Filter Devices
          </h1>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close filters"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M14 4L4 14M4 4L14 14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          <FilterSidebar {...sidebarProps} />
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="drawer-primary-btn"
            onClick={onClose}
          >
            Show {sidebarProps.matchingCount}{' '}
            {sidebarProps.matchingCount === 1 ? 'Product' : 'Products'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
