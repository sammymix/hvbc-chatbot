const MENU = [
  {
    section: "Savory Starters",
    items: [
      {
        name: "Brewery Pretzel",
        description: "Giant hand-twisted soft pretzel baked in-house, served with beer cheese and whole-grain mustard.",
        price: "$12",
      },
      {
        name: "Spent-Grain Nachos",
        description: "Tortilla chips piled with pulled pork, beer cheese, pico de gallo, jalapeños, sour cream, and scallions.",
        price: "$15",
      },
      {
        name: "Craft Wings",
        description: "One pound of crispy wings tossed in your choice of sauce: IPA Buffalo, Honey Gold, Smoky BBQ, or Dry Hop Rub. Served with celery and ranch.",
        price: "$14",
      },
      {
        name: "Taproom Flatbread",
        description: "Thin-crust flatbread with roasted garlic, brie, sliced pear, candied walnuts, and a drizzle of hot honey.",
        price: "$13",
      },
      {
        name: "Steamed Mussels",
        description: "Penn Cove mussels steamed in our Blonde Ale with shallots, garlic, and fresh herbs. Served with grilled sourdough.",
        price: "$16",
      },
      {
        name: "Valley Charcuterie",
        description: "Rotating selection of local PA cured meats, artisan cheeses, seasonal jam, cornichons, and spent-grain crackers.",
        price: "$18",
      },
    ],
  },
  {
    section: "BrewCo Pizza",
    note: "10-inch stone-baked crust. Gluten-free crust +$3.",
    items: [
      {
        name: "Margherita",
        description: "House tomato sauce, fresh mozzarella, San Marzano tomatoes, basil, and extra-virgin olive oil.",
        price: "$15",
      },
      {
        name: "Hop Head",
        description: "IPA-infused tomato sauce, pepperoni, hot soppressata, fresh mozzarella, and calabrian chili oil.",
        price: "$17",
      },
      {
        name: "Happy Valley Harvest",
        description: "Roasted butternut squash purée, caramelized onion, goat cheese, arugula, and toasted pepitas.",
        price: "$17",
      },
      {
        name: "The Nittany",
        description: "Garlic cream base, pulled rotisserie chicken, roasted red peppers, baby spinach, smoked mozzarella, and fresh lemon zest.",
        price: "$18",
      },
      {
        name: "Sausage & Fennel",
        description: "House tomato sauce, local sweet Italian sausage, fennel, roasted cherry tomatoes, and provolone.",
        price: "$17",
      },
    ],
  },
  {
    section: "Farm-Fresh Salads",
    note: "Add grilled chicken $5 · grilled salmon $8 · steak tips $9.",
    items: [
      {
        name: "Valley Garden",
        description: "Mixed local greens, cucumber, heirloom tomato, pickled red onion, shaved radish, and house white balsamic vinaigrette.",
        price: "$11",
      },
      {
        name: "Harvest Grain Bowl",
        description: "Farro, roasted beets, dried cranberries, candied pecans, apple, goat cheese, and apple cider vinaigrette.",
        price: "$14",
      },
      {
        name: "BrewCo Caesar",
        description: "Chopped romaine, spent-grain croutons, shaved Parmesan, and house Caesar dressing. Available with anchovies.",
        price: "$13",
      },
      {
        name: "Kale & Quinoa",
        description: "Massaged kale, tri-color quinoa, roasted sweet potato, pepitas, dried cherries, and lemon-tahini dressing.",
        price: "$14",
      },
    ],
  },
  {
    section: "BrewCo Handhelds",
    note: "All handhelds served with your choice of side.",
    items: [
      {
        name: "BrewCo Burger",
        description: "8 oz. local beef smash patty, American cheese, shredded lettuce, tomato, pickles, and BrewCo sauce on a brioche bun.",
        price: "$16",
      },
      {
        name: "Mt. Nittany Challenge Burger",
        description: "Three smash patties, triple cheddar, candied bacon, fried egg, caramelized onion, and jalapeño aioli. Finish it solo in under 10 minutes and it's on the house.",
        price: "$28",
      },
      {
        name: "Crispy Chicken Sandwich",
        description: "Buttermilk-brined fried chicken thigh, honey-IPA glaze, coleslaw, dill pickles, and hot sauce aioli on a brioche bun.",
        price: "$16",
      },
      {
        name: "Mushroom & Swiss Melt",
        description: "Roasted mixed mushrooms, caramelized onions, Swiss cheese, truffle aioli, and fresh thyme on toasted sourdough.",
        price: "$15",
      },
      {
        name: "Pulled Pork Sandwich",
        description: "Slow-smoked PA pork shoulder, smoky BrewCo BBQ sauce, house-made pickles, and jalapeño slaw on a toasted brioche bun.",
        price: "$15",
      },
      {
        name: "Fish Tacos",
        description: "Three corn tortillas with beer-battered cod, shredded purple cabbage, chipotle crema, pickled red onion, and fresh cilantro-lime.",
        price: "$17",
      },
      {
        name: "Steak Tip Wrap",
        description: "Marinated sirloin tips, roasted peppers, caramelized onion, arugula, horseradish cream, and aged cheddar in a grilled flour tortilla.",
        price: "$18",
      },
    ],
  },
  {
    section: "BrewCo Plates",
    items: [
      {
        name: "Brewery Mac & Cheese",
        description: "Cavatappi pasta in a four-cheese beer sauce — cheddar, gruyère, fontina, and Parmesan — topped with herbed breadcrumbs. Add: smoked pulled pork $4, jalapeños $1.",
        price: "$16",
      },
      {
        name: "Grilled Atlantic Salmon",
        description: "8 oz. filet with lemon-dill compound butter, roasted asparagus, and roasted garlic mashed potatoes.",
        price: "$26",
      },
      {
        name: "Stout-Braised Short Rib",
        description: "Slow-braised beef short rib in our Dark Stout with root vegetables, creamy polenta, and pickled gremolata.",
        price: "$32",
      },
      {
        name: "Rotisserie Half Chicken",
        description: "Free-range half chicken marinated in herbs and citrus, served with roasted fingerling potatoes and seasonal vegetables.",
        price: "$24",
      },
      {
        name: "Veggie Power Bowl",
        description: "Roasted seasonal vegetables, chickpeas, farro, hummus, tabbouleh, and harissa vinaigrette. Vegan.",
        price: "$18",
      },
      {
        name: "Fish & Chips",
        description: "Beer-battered cod, hand-cut fries, house-made tartar sauce, malt vinegar, and coleslaw.",
        price: "$20",
      },
    ],
  },
  {
    section: "Sides",
    items: [
      { name: "Hand-Cut Fries", description: "Crispy skin-on fries with BrewCo seasoning salt.", price: "$5" },
      { name: "Sweet Potato Fries", description: "Lightly seasoned and served with maple aioli.", price: "$6" },
      { name: "Spent-Grain Onion Rings", description: "Crispy rings in a spent-grain batter with chipotle dipping sauce.", price: "$7" },
      { name: "Side Salad", description: "Mixed greens, cucumber, and house vinaigrette.", price: "$5" },
      { name: "Seasonal Vegetables", description: "Roasted or sautéed chef's selection of the day.", price: "$6" },
      { name: "Garlic Mashed Potatoes", description: "Yukon Gold potatoes with roasted garlic, butter, and cream.", price: "$6" },
      { name: "Coleslaw", description: "House-made creamy coleslaw with apple cider vinegar.", price: "$4" },
    ],
  },
  {
    section: "Kids Menu",
    note: "For our littlest guests (12 & under). Served with a choice of side and a fountain drink.",
    items: [
      { name: "Mini Corn Dogs", description: "Six golden mini corn dogs with ketchup and honey mustard.", price: "$8" },
      { name: "Kids Cheeseburger", description: "4 oz. beef patty with American cheese, ketchup, and pickles on a soft bun.", price: "$9" },
      { name: "Grilled Cheese", description: "American cheese on toasted white bread with a cup of tomato soup.", price: "$8" },
      { name: "Buttered Noodles", description: "Cavatappi noodles tossed in butter and Parmesan.", price: "$7" },
      { name: "Kids Mac & Cheese", description: "Creamy house cheddar mac and cheese.", price: "$8" },
      { name: "Mini Cheese Pizza", description: "Personal 6-inch stone-baked pizza with tomato sauce and mozzarella.", price: "$9" },
    ],
  },
  {
    section: "Desserts",
    items: [
      {
        name: "Stout Chocolate Brownie",
        description: "Warm dark stout brownie, vanilla bean ice cream, chocolate fudge drizzle, and whipped cream.",
        price: "$9",
      },
      {
        name: "Bourbon Bread Pudding",
        description: "House-baked brioche bread pudding with bourbon caramel sauce and a scoop of butter pecan ice cream.",
        price: "$10",
      },
      {
        name: "Seasonal Cheesecake",
        description: "New York-style cheesecake on a graham cracker crust with a rotating seasonal fruit compote. Ask your server for today's flavor.",
        price: "$9",
      },
      {
        name: "IPA Lemon Tart",
        description: "Bright lemon curd in a buttery tart shell with IPA meringue toasted tableside.",
        price: "$9",
      },
      {
        name: "Spent-Grain Cookie Skillet",
        description: "Warm spent-grain chocolate chip cookie baked in a cast-iron skillet, topped with vanilla ice cream.",
        price: "$8",
      },
    ],
  },
];

export default function Menu() {
  return (
    <>
      <style>{`
        .menu-page {
          background: #fdf6e3;
          min-height: 100vh;
        }

        /* ── Page header ── */
        .menu-hero {
          background: #1a0f00;
          padding: 56px 32px 52px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .menu-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg, transparent, transparent 18px,
            rgba(201,153,58,0.03) 18px, rgba(201,153,58,0.03) 36px
          );
        }
        .menu-hero-inner { position: relative; }
        .menu-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .menu-page-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .menu-page-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
          letter-spacing: 0.03em;
        }

        /* ── Layout ── */
        .menu-body {
          max-width: 1100px;
          margin: 0 auto;
          padding: 60px 32px 80px;
          display: flex;
          flex-direction: column;
          gap: 64px;
        }

        /* ── Section ── */
        .menu-section-header {
          display: flex;
          align-items: baseline;
          gap: 16px;
          margin-bottom: 28px;
          padding-bottom: 14px;
          border-bottom: 2px solid #c9993a;
        }
        .menu-section-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.5rem;
          color: #1a0f00;
          letter-spacing: 0.01em;
        }
        .menu-section-note {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 300;
          color: #9a7a50;
          font-style: italic;
        }

        /* ── Item grid ── */
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }

        /* ── Item card ── */
        .menu-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 6px;
          padding: 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: box-shadow 0.18s, transform 0.18s;
        }
        .menu-card:hover {
          box-shadow: 0 6px 24px rgba(26,15,0,0.09);
          transform: translateY(-2px);
        }

        .menu-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
        }
        .menu-item-name {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #1a0f00;
          line-height: 1.2;
        }
        .menu-item-price {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.92rem;
          font-weight: 600;
          color: #c9993a;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .menu-item-desc {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.82rem;
          font-weight: 300;
          color: #5a3e1b;
          line-height: 1.65;
        }

        /* Sides grid — narrower cards look better in more columns */
        .menu-grid-sides {
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        }

        @media (max-width: 600px) {
          .menu-body { padding: 40px 20px 60px; gap: 48px; }
          .menu-grid, .menu-grid-sides { grid-template-columns: 1fr; }
          .menu-hero { padding: 40px 20px 36px; }
        }
      `}</style>

      <div className="menu-page">
        <div className="menu-hero">
          <div className="menu-hero-inner">
            <p className="menu-eyebrow">Happy Valley Brewing Company</p>
            <h1 className="menu-page-title">Our Menu</h1>
            <p className="menu-page-sub">Made from scratch · Locally sourced · Paired with craft beer</p>
          </div>
        </div>

        <div className="menu-body">
          {MENU.map(({ section, note, items }) => (
            <div key={section}>
              <div className="menu-section-header">
                <h2 className="menu-section-title">{section}</h2>
                {note && <span className="menu-section-note">{note}</span>}
              </div>
              <div className={`menu-grid${section === "Sides" ? " menu-grid-sides" : ""}`}>
                {items.map((item) => (
                  <div className="menu-card" key={item.name}>
                    <div className="menu-card-top">
                      <span className="menu-item-name">{item.name}</span>
                      <span className="menu-item-price">{item.price}</span>
                    </div>
                    <p className="menu-item-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
