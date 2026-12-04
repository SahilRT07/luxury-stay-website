import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { currency } from '../../data/rooms';
import { formatPrice } from '../../utils/format';
import './MenuTabs.css';

/**
 * Accessible tabbed menu. Arrow keys, Home and End move between tabs.
 * dietaryKey: { V: 'Vegetarian', ... }
 */
export default function MenuTabs({ menus, dietaryKey }) {
  const uid = useId();
  const [activeId, setActiveId] = useState(menus[0].id);
  const tabRefs = useRef([]);

  const active = menus.find((menu) => menu.id === activeId) ?? menus[0];
  const panelId = `${uid}-panel`;

  const selectTab = (index) => {
    const next = (index + menus.length) % menus.length;
    setActiveId(menus[next].id);
    tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event, index) => {
    const moves = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: menus.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      selectTab(moves[event.key]);
    }
  };

  return (
    <div className="menu-tabs">
      <div className="menu-tabs__list" role="tablist" aria-label="Menus">
        {menus.map((menu, index) => (
          <button
            key={menu.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${menu.id}`}
            className="menu-tabs__tab"
            aria-selected={menu.id === active.id}
            aria-controls={panelId}
            tabIndex={menu.id === active.id ? 0 : -1}
            onClick={() => setActiveId(menu.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {menu.label}
          </button>
        ))}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active.id}`}
        tabIndex={0}
        className="menu-tabs__panel"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="menu-tabs__note">{active.note}</p>
            <ul className="menu-list list-reset">
              {active.items.map(({ name, description, price, dietary }) => (
                <li key={name} className="menu-item">
                  <div className="menu-item__head">
                    <h3 className="menu-item__name">{name}</h3>
                    <span className="menu-item__rule" aria-hidden="true" />
                    <span className="menu-item__price">{formatPrice(price, currency)}</span>
                  </div>
                  <p className="menu-item__desc">{description}</p>
                  {dietary.length > 0 && (
                    <ul className="menu-item__tags list-reset" aria-label="Dietary information">
                      {dietary.map((tag) => (
                        <li key={tag}>
                          <span aria-hidden="true" title={dietaryKey[tag]}>
                            {tag}
                          </span>
                          <span className="visually-hidden">{dietaryKey[tag]}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="menu-tabs__legend">
        {Object.entries(dietaryKey)
          .map(([code, label]) => `${code} ${label}`)
          .join('  ·  ')}
      </p>
    </div>
  );
}