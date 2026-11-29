import React from 'react';
import styles from './Menu.module.css';

const dishes = [
  {
    id: 'garden-thali',
    name: 'Garden thali',
    description: 'Seasonal vegetables, dal, rice and roti',
    price: '₹249',
    image: '/assets/dish_1.svg',
    alt: 'Garden thali plate with seasonal vegetables, dal, rice and roti',
  },
  {
    id: 'paneer-tikka-bowl',
    name: 'Paneer tikka bowl',
    description: 'Grilled paneer, greens and fragrant rice',
    price: '₹289',
    image: '/assets/dish_2.svg',
    alt: 'Paneer tikka bowl with grilled paneer, greens and fragrant rice',
  },
  {
    id: 'masala-dosa',
    name: 'Masala dosa',
    description: 'Crisp dosa, coconut chutney and sambar',
    price: '₹179',
    image: '/assets/dish_3.svg',
    alt: 'Masala dosa served with coconut chutney and sambar',
  },
];

export default function Menu() {
  return (
    <section id="menu" className={styles.menu} aria-labelledby="menu-title">
      <div className={styles.inner}>
        <h2 id="menu-title" className={styles.title}>
          Explore our menu
        </h2>
        <p className={styles.subtitle}>Three favourites from our kitchen.</p>
        <ul className={styles.grid}>
          {dishes.map((dish) => (
            <li key={dish.id} className={styles.cardItem}>
              <article className={styles.card}>
                <img
                  className={styles.image}
                  src={dish.image}
                  width="640"
                  height="400"
                  alt={dish.alt}
                  loading="lazy"
                  decoding="async"
                />
                <h3 className={styles.name}>{dish.name}</h3>
                <p className={styles.price}>{dish.price}</p>
                <p className={styles.description}>{dish.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
