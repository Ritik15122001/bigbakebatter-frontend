import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../common/Icon';
import Pic from '../common/Pic';
import { addonCategories } from '../../data/addons';
import { useCartStore } from '../../store/cartStore';
import { useUiStore } from '../../store/uiStore';
import { useProductStore } from '../../store/productStore';
import { useEscapeToClose } from '../../hooks/useEscapeToClose';
import { money } from '../../utils/format';

// Used when the API has no add-on groups (or an older API); "popular" is a virtual group.
const FALLBACK_GROUPS = addonCategories.filter((c) => c.key !== 'popular');
const POPULAR = { key: 'popular', label: 'Popular picks', icon: 'star' };
const CLOSE_DRAG = 90; // px dragged down on the handle that closes the sheet

/**
 * "Add more fun to the celebration" upsell shown right after Add to cart / Buy
 * now — a full-height bottom sheet with collapsible add-on groups.
 */
export default function AddonsModal() {
  const navigate = useNavigate();
  const open = useUiStore((s) => s.addonsModalOpen);
  const closeAddonsModal = useUiStore((s) => s.closeAddonsModal);
  const items = useCartStore((s) => s.items);
  const addAddon = useCartStore((s) => s.addAddon);
  const updateQty = useCartStore((s) => s.updateQty);
  const addons = useProductStore((s) => s.addons);
  const apiGroups = useProductStore((s) => s.addonGroups);
  const [openKeys, setOpenKeys] = useState(() => new Set([POPULAR.key]));
  const dragRef = useRef(null);

  useEscapeToClose(open, closeAddonsModal);

  // Lock the page behind the sheet.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const sections = useMemo(() => {
    const groups = [...(apiGroups.length ? apiGroups : FALLBACK_GROUPS)].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const out = [{ ...POPULAR, items: addons.filter((a) => a.popular) }];
    groups.forEach((g) => out.push({ key: g.key, label: g.label, icon: g.icon || 'gift', items: addons.filter((a) => a.cat === g.key) }));
    // Add-ons whose group was deleted still need a home.
    const known = new Set(groups.map((g) => g.key));
    const orphans = addons.filter((a) => !known.has(a.cat));
    if (orphans.length) out.push({ key: '_more', label: 'More add-ons', icon: 'plus', items: orphans });
    return out.filter((s) => s.items.length);
  }, [addons, apiGroups]);

  if (!open) return null;

  const lineFor = (id) => items.find((i) => i.key === 'addon-' + id);
  const addonLines = items.filter((i) => i.isAddon);
  const addedCount = addonLines.reduce((n, i) => n + i.qty, 0);
  const addedTotal = addonLines.reduce((n, i) => n + i.unit * i.qty, 0);
  const allOpen = sections.every((s) => openKeys.has(s.key));

  const toggle = (key) => setOpenKeys((prev) => {
    const next = new Set(prev);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    return next;
  });
  const toggleAll = () => setOpenKeys(allOpen ? new Set() : new Set(sections.map((s) => s.key)));

  const goToCart = () => {
    closeAddonsModal();
    navigate('/cart');
  };

  const drag = {
    onTouchStart: (e) => { dragRef.current = e.touches[0].clientY; },
    onTouchEnd: (e) => {
      const start = dragRef.current;
      dragRef.current = null;
      if (start != null && e.changedTouches[0].clientY - start > CLOSE_DRAG) closeAddonsModal();
    },
  };

  return (
    <div className="overlay open sheet-overlay" role="dialog" aria-modal="true" aria-labelledby="addons-title" onClick={(e) => e.target === e.currentTarget && closeAddonsModal()}>
      <div className="addon-sheet">
        <header className="as-head" {...drag}>
          <span className="as-grip" aria-hidden="true" />
          <div className="as-title">
            <span className="as-title-ico"><Icon name="party" className="icon" /></span>
            <div>
              <h3 id="addons-title">Add more fun to the celebration</h3>
              <p>Candles, toppers and treats that arrive with your cake.</p>
            </div>
          </div>
          <div className="row gap-2 center">
            {sections.length > 1 && (
              <button type="button" className="as-link" onClick={toggleAll}>
                {allOpen ? 'Collapse all' : 'Expand all'}
              </button>
            )}
            <button type="button" className="x-btn" aria-label="Close" onClick={closeAddonsModal}>
              <Icon name="x" />
            </button>
          </div>
        </header>

        <div className="as-body">
          {sections.length === 0 ? (
            <p className="addon-empty">No add-ons are available right now.</p>
          ) : (
            sections.map((s) => {
              const isOpen = openKeys.has(s.key);
              const added = s.items.filter((a) => lineFor(a.id)).length;
              const panelId = `as-panel-${s.key}`;
              return (
                <section key={s.key} className={`as-group ${isOpen ? 'open' : ''}`}>
                  <button type="button" className="as-group-head" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(s.key)}>
                    <span className="ico"><Icon name={s.icon} className="icon" /></span>
                    <span className="label">
                      {s.label}
                      <small>{s.items.length} item{s.items.length === 1 ? '' : 's'}</small>
                    </span>
                    {added > 0 && <span className="as-added">{added} added</span>}
                    <Icon name="cdown" className="icon icon-sm chev" />
                  </button>
                  {isOpen && (
                    <div className="addon-grid" id={panelId}>
                      {s.items.map((a) => {
                        const line = lineFor(a.id);
                        return (
                          <div className={`addon-card ${line ? 'on' : ''}`} key={a.id}>
                            <span className="thumb">
                              <Pic src={a.img} alt={a.name} ph={a.ph} sizes="64px"/>
                              {line && <span className="tick" aria-hidden="true"><Icon name="check" className="icon icon-sm" /></span>}
                            </span>
                            <span className="name">{a.name}</span>
                            <span className="row-price">
                              <span className="pricetag">
                                {money(a.price)}
                                {a.unit && <small> {a.unit}</small>}
                              </span>
                              {line ? (
                                <span className="as-stepper" role="group" aria-label={`Quantity of ${a.name}`}>
                                  <button type="button" aria-label="Remove one" onClick={() => updateQty(line.key, -1)}><Icon name="minus" className="icon icon-sm" /></button>
                                  <b aria-live="polite">{line.qty}</b>
                                  <button type="button" aria-label="Add one more" onClick={() => updateQty(line.key, 1)}><Icon name="plus" className="icon icon-sm" /></button>
                                </span>
                              ) : (
                                <button type="button" className="addon-add-btn" onClick={() => addAddon(a)}>
                                  <Icon name="plus" className="icon icon-sm" />
                                  Add
                                </button>
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>

        <footer className="as-foot">
          <span className="as-summary">
            {addedCount > 0 ? (
              <>
                <b>{addedCount} add-on{addedCount === 1 ? '' : 's'}</b>
                <span>{money(addedTotal)} added to your cart</span>
              </>
            ) : (
              <>
                <b>Nothing added yet</b>
                <span>You can always add extras from the cart</span>
              </>
            )}
          </span>
          <button type="button" className="btn btn-outline" onClick={closeAddonsModal}>Keep shopping</button>
          <button type="button" className="btn btn-primary" onClick={goToCart}>
            {addedCount > 0 ? 'Go to cart' : 'Skip to cart'}
            <Icon name="aright" className="icon icon-sm" />
          </button>
        </footer>
      </div>
    </div>
  );
}
