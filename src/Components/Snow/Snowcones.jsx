// Pages/Snowcones.js

import React from 'react';
import "../Snow/snowcones.css" // Create this CSS file for custom styling
import snowconeMenu from '../../assets/Lakeside/newsnow.jpg';

const Snowcones = () => {
  return (
    <div className="snowcones-page">
      <h1 className="snowcones-title">Lakeside Sno</h1>
      <p className="snowcones-subtitle">Artisan Sno Balls • Cool Off with Delicious Flavors!</p>

      <div className="snowcones-image-container">
        <img src={snowconeMenu} alt="Lakeside Sno Menu" className="snowcones-image" />
      </div>

      {/* Mobile-only text menu — image text is unreadable on phones */}
      <div className="sno-mobile-menu" aria-label="Lakeside Sno menu">
        <div className="sno-mobile-menu__grid">
          <section className="sno-size">
            <h3>Frostbite <span>· $2</span></h3>
            <p className="sno-size__oz">8 oz</p>
            <ul>
              <li>Apple Pie</li>
              <li>Bahama Mama</li>
              <li>Banana</li>
              <li>Banana Daiquiri</li>
              <li>Birthday Cake</li>
              <li>Black Cherry</li>
              <li>Blueberry</li>
              <li>Blue Hawaiian</li>
              <li>Blue Raspberry*</li>
            </ul>
          </section>

          <section className="sno-size">
            <h3>Chiller <span>· $3</span></h3>
            <p className="sno-size__oz">12 oz</p>
            <ul>
              <li>Bubblegum</li>
              <li>Candy Apple</li>
              <li>Cheesecake</li>
              <li>Cherry*</li>
              <li>Coconut</li>
              <li>Coffee</li>
              <li>Cookie Dough</li>
              <li>Cotton Candy</li>
              <li>Dinosaur</li>
            </ul>
          </section>

          <section className="sno-size">
            <h3>Blizzard <span>· $4</span></h3>
            <p className="sno-size__oz">16 oz</p>
            <ul>
              <li>Fireball</li>
              <li>Grape*</li>
              <li>Honeydew Melon</li>
              <li>Hurricane</li>
              <li>Kiwi</li>
              <li>Lemon</li>
              <li>Lime</li>
              <li>Mango</li>
              <li>Orange</li>
            </ul>
          </section>

          <section className="sno-size">
            <h3>Avalanche <span>· $5</span></h3>
            <p className="sno-size__oz">20 oz</p>
            <ul>
              <li>Passion Fruit</li>
              <li>Peach</li>
              <li>Pineapple</li>
              <li>Raspberry</li>
              <li>Rootbeer</li>
              <li>Sour Apple</li>
              <li>Strawberry*</li>
              <li>Strawberry Kiwi</li>
              <li>Tiger Blood</li>
              <li>Tsunami</li>
              <li>Vanilla</li>
              <li>Watermelon</li>
            </ul>
          </section>
        </div>

        <div className="sno-extras">
          <h4>Extras &amp; Drinks</h4>
          <ul>
            <li>Sweet Cream — $1</li>
            <li>Pucker Up! — $0.50</li>
            <li>Ice Cream — $3</li>
            <li>Cotton Candy — $5</li>
            <li>Marshmallow Cream — $1</li>
            <li>Water — $2</li>
            <li>Soda — $2</li>
            <li>Gatorade — $3</li>
          </ul>
        </div>

        <p className="sno-mobile-menu__fineprint">
          All prices include sales tax and up to 2 flavors per Sno Ball. *Sugar-free available.
        </p>
      </div>

      <p className="snowcones-note">
        All prices include tax. Choose up to <strong>2 flavors per sno ball</strong>.{' '}
        *Sugar-free options available.
      </p>
    </div>
  );
};

export default Snowcones;
