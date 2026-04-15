import { useMemo, useState } from "react";

const rubyData = {
  name: "RUBY",
  tagline: "Bistro de famille",
  address: "97 Bd de la Mission Marchand, 92400 Courbevoie",
  phoneDisplay: "01 40 97 02 05",
  phoneNumber: "+33140970205",
  smsNumber: "+33661667695",
  openingDays: "Du lundi au vendredi",
  openingHours: "Déjeuner, dîner et happy hour",
  lunchMenu: {
    title: "Menu déjeuner",
    options: [
      "Entrée + plat ou plat + dessert · 23€",
      "Entrée + plat + dessert · 28€",
    ],
    note: "Valable du lundi au vendredi midi, hors jours fériés.",
  },
  happyHour: {
    title: "Happy hour 5€",
    hours: "17h – 20h · lundi au vendredi",
    items: [
      "Bières 50cl : Monaco, Pelforth Blonde, Panaché, Bières-sirop",
      "Cocktails : Apérol Spritz, Mojito, Moscow Mules",
      "Mocktails : Exotique, Thé glacé maison",
      "Verre de vin 25cl : rosé, rouge, blanc",
    ],
  },
  gallery: [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
  ],
  menuSections: {
    entrees: [
      {
        name: "Œuf mayo du Ruby",
        desc: "Mayonnaise japonaise au miso et dashi, wakame et croûtons",
        price: "8€",
      },
      {
        name: "Burrata & aubergine confite",
        desc: "Burrata, aubergine, basilic, tomate grappe, pignons de pin",
        price: "12€",
      },
      {
        name: "Velouté du moment",
        desc: "Suggestion du moment",
        price: "11€",
      },
      {
        name: "Poulet dynamite",
        desc: "Sauce chili thaï",
        price: "9€",
      },
      {
        name: "Focaccia provençale",
        desc: "Crème de chèvre et feta, duo de sauces tomate & pesto basilic",
        price: "12€",
      },
      {
        name: "Tempura de chou-fleur au curry",
        desc: "Chou-fleur frit, sauce tzatziki, pickles d’oignons rouges, menthe",
        price: "10€",
      },
      {
        name: "Saumon gravlax nordique",
        desc: "Crème d’aneth, purée de betterave et gel d’agrumes",
        price: "13€",
      },
      {
        name: "Salade patate douce & bœuf effiloché",
        desc: "Fêta, grenade, vinaigrette aux agrumes et au romarin",
        price: "12€",
      },
    ],
    salades: [
      {
        name: "Salade César",
        desc: "Poulet pané, œufs durs, salade, tomates cerises, copeaux de parmesan, croûtons, sauce césar",
        price: "19€",
      },
      {
        name: "La salade qui croque !",
        desc: "Samossas croustillants au chèvre, mesclun, romaine, noix, figue, tomate, miel et oignons pickles",
        price: "19€",
      },
      {
        name: "Poke bowl saumon",
        desc: "Saumon frais, riz étuvé, fèves, concombre, mangue, radis, avocat, tomates cerises",
        price: "19€",
      },
      {
        name: "Poke bowl falafel",
        desc: "Falafel, riz étuvé, fèves, concombre, mangue, radis, avocat, tomates cerises",
        price: "17€",
      },
    ],
    pates: [
      {
        name: "Mafaldine aux gambas grillées",
        desc: "Bisque de homard, gambas grillées & herbes fraîches",
        price: "26€",
      },
      {
        name: "Rigatoni alla stracciatella",
        desc: "Pâtes crémeuses à la stracciatella",
        price: "18€",
      },
    ],
    viandes: [
      {
        name: "Cordon wouaah !",
        desc: "Comté & jambon de dinde, sauce paprika fumé",
        price: "20€",
      },
      {
        name: "Chicken burger",
        desc: "Coleslaw croquant, sauce paprika fumé, cantal",
        price: "17€",
      },
      {
        name: "Souris d’agneau 8h",
        desc: "Jus corsé, figue rôtie & éclats de noisette",
        price: "25€",
      },
      {
        name: "Entrecôte mature",
        desc: "Bœuf maturé 30 jours",
        price: "30€",
      },
      {
        name: "Plat du jour",
        desc: "Seulement le midi",
        price: "19€",
      },
      {
        name: "Burger du Ruby (XXL + 5€)",
        desc: "Steak haché, oignons rouges, salade, cantal, cheddar, sauce du chef",
        price: "18€",
      },
      {
        name: "Tartare du chef à l’italienne",
        desc: "Basilic, pesto, tomates confites, pignons & croûtons croquants",
        price: "20€",
      },
      {
        name: "Bavette de bœuf façon tataki",
        desc: "Sauce tataki",
        price: "22€",
      },
      {
        name: "Suprême de volaille sauce morilles",
        desc: "Volaille tendre, sauce crémeuse aux morilles",
        price: "25€",
      },
    ],
    poissons: [
      {
        name: "Filet de daurade",
        desc: "Sauce infusée au romarin façon Bocuse",
        price: "26€",
      },
      {
        name: "Fish and chips",
        desc: "Filet de cabillaud pané, sauce tartare persillée",
        price: "18€",
      },
      {
        name: "Tataki de saumon laqué",
        desc: "Miso, cébette, oignons crispy & mayonnaise spicy",
        price: "26€",
      },
    ],
    supplements: [
      {
        name: "Garniture supplémentaire",
        desc: "Purée, riz parfumé, frites, salade, légumes, polenta crémeuse",
        price: "4€",
      },
      {
        name: "Sauces au choix",
        desc: "Poivre, béarnaise, mayonnaise, moutarde, barbecue",
        price: "",
      },
    ],
    desserts: [
      {
        name: "Tarte aux trois chocolats",
        desc: "Dessert maison",
        price: "10€",
      },
      {
        name: "Tarte fine aux pommes et glace vanille",
        desc: "Servie tiède avec glace vanille",
        price: "10€",
      },
      {
        name: "Brioche façon pain perdu",
        desc: "Glace vanille, coulis de caramel beurre salé",
        price: "8€",
      },
      {
        name: "Crème brûlée à la vanille",
        desc: "Classique",
        price: "8€",
      },
      {
        name: "Profiteroles",
        desc: "Choux maison, glace vanille, sauce chocolat, crème fouettée",
        price: "10€",
      },
      {
        name: "Mille-feuille à la poire",
        desc: "Poire et coulis caramel beurre salé",
        price: "10€",
      },
      {
        name: "Tiramisu",
        desc: "Maison",
        price: "10€",
      },
      {
        name: "Café ou thé gourmand",
        desc: "Assortiment gourmand",
        price: "11€",
      },
    ],
    glaces: [
      {
        name: "Dame Blanche",
        desc: "Glace vanille, sauce chocolat, crème fouettée",
        price: "9€",
      },
      {
        name: "Affogato",
        desc: "Glace vanille, baileys, café",
        price: "11€",
      },
      {
        name: "Colonel",
        desc: "Glace citron, vodka",
        price: "11€",
      },
      {
        name: "Glaces & sorbets",
        desc: "Vanille, pistache, chocolat, café, citron, fraise, mangue, menthe · 2 boules 6€ · 3 boules 8€",
        price: "",
      },
    ],
    cocktails: [
      {
        name: "Porn Star Martini",
        desc: "Passoa, vodka Absolut, citron vert, vanille, passion, shot de prosecco",
        price: "11€",
      },
      {
        name: "Mojito",
        desc: "Rhum, sucre de canne, citrons verts, menthe fraîche, eau gazeuse",
        price: "11€",
      },
      {
        name: "Golden Mule",
        desc: "Vodka Absolut, Saint-Germain, citron vert, ginger beer",
        price: "11€",
      },
      {
        name: "Negroni",
        desc: "Gin Bombay Sapphire, Martini Rosso, Campari",
        price: "11€",
      },
      {
        name: "Caipirinha",
        desc: "Cachaça, citrons verts, sirop de sucre de canne",
        price: "11€",
      },
      {
        name: "Ruby",
        desc: "Gin, crème de mûre, citron vert, sirop de sucre de canne",
        price: "11€",
      },
      {
        name: "Pina Colada",
        desc: "Rhum Bacardi, coco, ananas, crème de coco",
        price: "11€",
      },
      {
        name: "Expresso Martini",
        desc: "Vodka Absolut, Kahlúa, expresso",
        price: "11€",
      },
      {
        name: "Margarita",
        desc: "Tequila, triple sec, citron vert",
        price: "11€",
      },
    ],
    softs: [
      { name: "Coca-Cola / Zéro", desc: "33cl", price: "4,5€" },
      { name: "Schweppes", desc: "25cl", price: "4,5€" },
      { name: "Perrier", desc: "33cl", price: "4,5€" },
      { name: "Orangina / Fuze Tea", desc: "25cl", price: "4,5€" },
      { name: "Thé glacé maison", desc: "33cl", price: "6€" },
      { name: "Jus de fruits", desc: "Orange, tomate, ananas, pomme, fraise", price: "4€" },
    ],
    vins: {
      blancs: [
        { name: "Sauvignon blanc AOP", desc: "12,5cl 6€ · 50cl 20€ · 75cl 26€", price: "" },
        { name: "Chardonnay AOP", desc: "12,5cl 8€ · 50cl 22€ · 75cl 32€", price: "" },
        { name: "Sancerre", desc: "12,5cl 10€ · 50cl 28€ · 75cl 40€", price: "" },
      ],
      roses: [
        { name: "Rosé d’été", desc: "12,5cl 6€ · 50cl 20€ · 75cl 27€", price: "" },
        { name: "Gris blanc IGP", desc: "12,5cl 8€ · 50cl 22€ · 75cl 31€", price: "" },
        { name: "Minuty AOC", desc: "75cl 45€", price: "" },
      ],
      rouges: [
        { name: "Brouilly AOP", desc: "12,5cl 8€ · 50cl 22€ · 75cl 31€", price: "" },
        { name: "Côtes du Rhône Villages AOP", desc: "12,5cl 7€ · 50cl 20€ · 75cl 27€", price: "" },
        { name: "Bordeaux supérieur AOC", desc: "12,5cl 8€ · 50cl 23€ · 75cl 32€", price: "" },
      ],
    },
  },
};

const styles = {
  page: {
    backgroundColor: "#f6f1e6",
    color: "#1f2937",
    minHeight: "100vh",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
  },
  hero: {
    background: "#174c25",
    color: "white",
    position: "relative",
    overflow: "hidden",
  },
  heroInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "80px 24px",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "48px",
    alignItems: "center",
  },
  eyebrow: {
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.3em",
    opacity: 0.7,
    marginBottom: "16px",
  },
  heroTitle: {
    fontSize: "64px",
    lineHeight: 1,
    margin: 0,
  },
  heroSubtitle: {
    marginTop: "16px",
    fontSize: "28px",
    color: "#d8ccb2",
  },
  heroText: {
    marginTop: "24px",
    maxWidth: "600px",
    fontSize: "18px",
    lineHeight: 1.7,
    opacity: 0.85,
  },
  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "28px",
  },
  primaryBtn: {
    border: "none",
    background: "white",
    color: "#174c25",
    padding: "14px 22px",
    borderRadius: "16px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },
  secondaryBtn: {
    border: "1px solid rgba(255,255,255,0.35)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    padding: "14px 22px",
    borderRadius: "16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  infoRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "16px",
    marginTop: "32px",
  },
  infoCard: {
    background: "rgba(255,255,255,0.85)",
    color: "#111827",
    borderRadius: "18px",
    padding: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
  },
  infoLabel: {
    fontSize: "14px",
    color: "#6b7280",
  },
  infoValue: {
    marginTop: "6px",
    fontWeight: 600,
  },
  heroPhotos: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  photoCard: {
    background: "rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "14px",
    boxShadow: "0 14px 36px rgba(0,0,0,0.18)",
  },
  photoTall: {
    height: "320px",
    borderRadius: "20px",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  photoSmall: {
    height: "180px",
    borderRadius: "20px",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  heroInfoBox: {
    background: "rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "22px",
    boxShadow: "0 14px 36px rgba(0,0,0,0.18)",
  },
  section: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "72px 24px",
  },
  sectionGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 0.95fr",
    gap: "40px",
  },
  sectionTitle: {
    fontSize: "38px",
    margin: 0,
  },
  sectionText: {
    marginTop: "14px",
    color: "#6b7280",
    lineHeight: 1.7,
  },
  theForkBox: {
    marginTop: "28px",
    background: "white",
    borderRadius: "28px",
    padding: "24px",
    boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
    border: "1px solid #e5e7eb",
  },
  softBox: {
    background: "#f2ecdf",
    borderRadius: "18px",
    padding: "16px",
  },
  formBox: {
    marginTop: "22px",
    background: "white",
    borderRadius: "28px",
    padding: "24px",
    boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#374151",
  },
  input: {
    width: "100%",
    borderRadius: "16px",
    border: "1px solid #d1d5db",
    padding: "14px 16px",
    fontSize: "15px",
    outline: "none",
    background: "white",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    borderRadius: "16px",
    border: "1px solid #d1d5db",
    padding: "14px 16px",
    fontSize: "15px",
    outline: "none",
    resize: "vertical",
    background: "white",
  },
  blackBtn: {
    border: "none",
    background: "#111111",
    color: "white",
    padding: "14px 22px",
    borderRadius: "16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  greenBtn: {
    border: "none",
    background: "#174c25",
    color: "white",
    padding: "14px 22px",
    borderRadius: "16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  outlineBtnDark: {
    border: "1px solid #d1d5db",
    background: "white",
    color: "#111827",
    padding: "14px 22px",
    borderRadius: "16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  infoPanel: {
    background: "white",
    borderRadius: "28px",
    padding: "24px",
    boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
  },
  sectionHeaderWrap: {
    maxWidth: "760px",
  },
  overline: {
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.25em",
    color: "#6b7280",
    marginBottom: "12px",
  },
  menuTopRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
    marginTop: "32px",
  },
  greenPanel: {
    background: "#174c25",
    color: "white",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
  },
  whitePanel: {
    background: "white",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 10px 32px rgba(0,0,0,0.08)",
  },
  menuSection: {
    marginTop: "56px",
  },
  menuSectionTitle: {
    fontSize: "30px",
    marginBottom: "18px",
  },
  menuGrid3: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "16px",
  },
  menuGrid2: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
  },
  dishCard: {
    background: "white",
    borderRadius: "22px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
  },
  dishHead: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "flex-start",
  },
  dishTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#111827",
  },
  dishDesc: {
    marginTop: "10px",
    fontSize: "14px",
    lineHeight: 1.6,
    color: "#6b7280",
  },
  dishPrice: {
    whiteSpace: "nowrap",
    fontWeight: 700,
    color: "#111827",
  },
};

function SectionTitle({ eyebrow, title, text, light = false }) {
  return (
    <div style={styles.sectionHeaderWrap}>
      <div
        style={{
          ...styles.overline,
          color: light ? "rgba(255,255,255,0.65)" : "#6b7280",
        }}
      >
        {eyebrow}
      </div>
      <h2
        style={{
          ...styles.sectionTitle,
          color: light ? "white" : "#111827",
        }}
      >
        {title}
      </h2>
      {text ? (
        <p
          style={{
            ...styles.sectionText,
            color: light ? "rgba(255,255,255,0.78)" : "#6b7280",
          }}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div style={styles.infoCard}>
      <div style={styles.infoLabel}>{title}</div>
      <div style={styles.infoValue}>{value}</div>
    </div>
  );
}

function MenuCard({ item }) {
  return (
    <div style={styles.dishCard}>
      <div style={styles.dishHead}>
        <div style={styles.dishTitle}>{item.name}</div>
        {item.price ? <div style={styles.dishPrice}>{item.price}</div> : null}
      </div>
      {item.desc ? <div style={styles.dishDesc}>{item.desc}</div> : null}
    </div>
  );
}

function MenuSection({ title, items, columns = 3 }) {
  return (
    <div style={styles.menuSection}>
      <h3 style={styles.menuSectionTitle}>{title}</h3>
      <div style={columns === 2 ? styles.menuGrid2 : styles.menuGrid3}>
        {items.map((item) => (
          <MenuCard key={`${title}-${item.name}`} item={item} />
        ))}
      </div>
    </div>
  );
}

function ReservationForm({ form, onChange, smsHref, phoneNumber }) {
  return (
    <form
      style={styles.formBox}
      onSubmit={(e) => e.preventDefault()}
    >
      <div style={styles.formGrid}>
        <div style={styles.fieldWrap}>
          <label htmlFor="nom" style={styles.label}>Nom</label>
          <input
            id="nom"
            name="nom"
            value={form.nom}
            onChange={onChange}
            style={styles.input}
            placeholder="Votre nom"
          />
        </div>

        <div style={styles.fieldWrap}>
          <label htmlFor="telephone" style={styles.label}>Téléphone</label>
          <input
            id="telephone"
            name="telephone"
            value={form.telephone}
            onChange={onChange}
            style={styles.input}
            placeholder="06..."
          />
        </div>

        <div style={styles.fieldWrap}>
          <label htmlFor="date" style={styles.label}>Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={onChange}
            style={styles.input}
          />
        </div>

        <div style={styles.fieldWrap}>
          <label htmlFor="heure" style={styles.label}>Heure</label>
          <input
            id="heure"
            name="heure"
            type="time"
            value={form.heure}
            onChange={onChange}
            style={styles.input}
          />
        </div>

        <div style={{ ...styles.fieldWrap, gridColumn: "1 / -1" }}>
          <label htmlFor="personnes" style={styles.label}>Nombre de personnes</label>
          <input
            id="personnes"
            name="personnes"
            value={form.personnes}
            onChange={onChange}
            style={styles.input}
            placeholder="2"
          />
        </div>

        <div style={{ ...styles.fieldWrap, gridColumn: "1 / -1" }}>
          <label htmlFor="message" style={styles.label}>Message</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={onChange}
            style={styles.textarea}
            placeholder="Précisions éventuelles"
          />
        </div>
      </div>

      <div style={styles.buttonRow}>
        <button
          type="button"
          onClick={() => {
            window.location.href = smsHref;
          }}
          style={styles.greenBtn}
        >
          Confirmer réservation
        </button>

        <button
          type="button"
          onClick={() => {
            window.open(`tel:${phoneNumber}`, "_self");
          }}
          style={styles.outlineBtnDark}
        >
          Appeler pour réserver
        </button>
      </div>
    </form>
  );
}

export default function App() {
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    date: "",
    heure: "",
    personnes: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const smsHref = useMemo(() => {
    const smsBody = encodeURIComponent(
      `Bonjour, je souhaite réserver une table chez ${rubyData.name}.\n\nNom : ${form.nom}\nTéléphone : ${form.telephone}\nDate : ${form.date}\nHeure : ${form.heure}\nNombre de personnes : ${form.personnes}\nMessage : ${form.message}`
    );
    return `sms:${rubyData.smsNumber}?&body=${smsBody}`;
  }, [form]);

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div>
            <div style={styles.eyebrow}>Courbevoie</div>
            <h1 style={styles.heroTitle}>{rubyData.name}</h1>
            <div style={styles.heroSubtitle}>{rubyData.tagline}</div>
            <p style={styles.heroText}>
              Une page élégante, une réservation rapide et toute la carte intégrée dans le site.
            </p>

            <div style={styles.buttonRow}>
              <button
                type="button"
                onClick={() => {
                  document.getElementById("reservation")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                style={styles.primaryBtn}
              >
                Réserver une table
              </button>

              <button
                type="button"
                onClick={() => setShowFullMenu((prev) => !prev)}
                style={styles.secondaryBtn}
              >
                {showFullMenu ? "Masquer la carte" : "Voir la carte"}
              </button>
            </div>

            <div style={styles.infoRow}>
              <InfoCard title="Adresse" value="Courbevoie" />
              <InfoCard title="Téléphone" value={rubyData.phoneDisplay} />
              <InfoCard title="Déjeuner" value="23€ / 28€" />
            </div>
          </div>

          <div style={styles.heroPhotos}>
            <div style={styles.photoCard}>
              <div
                style={{
                  ...styles.photoTall,
                  backgroundImage: `url(${rubyData.gallery[0]})`,
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 28 }}>
              <div style={styles.photoCard}>
                <div
                  style={{
                    ...styles.photoSmall,
                    backgroundImage: `url(${rubyData.gallery[1]})`,
                  }}
                />
              </div>

              <div style={styles.heroInfoBox}>
                <div style={{ ...styles.eyebrow, marginBottom: 10 }}>Informations</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>{rubyData.address}</div>
                <div style={{ marginTop: 8, opacity: 0.82 }}>{rubyData.phoneDisplay}</div>
                <div style={{ marginTop: 18, fontSize: 14, opacity: 0.72 }}>{rubyData.openingDays}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reservation" style={styles.section}>
        <div style={styles.sectionGrid}>
          <div>
            <SectionTitle
              eyebrow="Réservation"
              title="Réserver en quelques secondes"
              text="Remplissez les informations puis confirmez par SMS, appel ou via TheFork."
            />

            <div style={styles.theForkBox}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
                <div>
                  <div style={styles.overline}>TheFork</div>
                  <h3 style={{ fontSize: 28, margin: 0 }}>Réserver en ligne</h3>
                  <p style={{ ...styles.sectionText, marginTop: 14 }}>
                    Accédez directement à la page de réservation TheFork du restaurant pour voir les créneaux disponibles et réserver en ligne.
                  </p>
                </div>

                <div style={{ ...styles.softBox, minWidth: 120, textAlign: "right" }}>
                  <div style={styles.infoLabel}>Restaurant</div>
                  <div style={{ ...styles.infoValue, marginTop: 4 }}>Ruby</div>
                </div>
              </div>

              <div style={{ ...styles.menuGrid3, marginTop: 18 }}>
                <div style={styles.softBox}>
                  <div style={styles.infoLabel}>Réservation</div>
                  <div style={{ ...styles.infoValue, marginTop: 4 }}>TheFork</div>
                </div>
                <div style={styles.softBox}>
                  <div style={styles.infoLabel}>Lieu</div>
                  <div style={{ ...styles.infoValue, marginTop: 4 }}>Courbevoie</div>
                </div>
                <div style={styles.softBox}>
                  <div style={styles.infoLabel}>Accès</div>
                  <div style={{ ...styles.infoValue, marginTop: 4 }}>En 1 clic</div>
                </div>
              </div>

              <div style={styles.buttonRow}>
                <button
                  type="button"
                  onClick={() => {
                    window.open(
                      "https://www.thefork.fr/restaurant/ruby-r842502",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  style={styles.blackBtn}
                >
                  Ouvrir TheFork
                </button>

                <button
                  type="button"
                  onClick={() => {
                    window.open(
                      "https://www.thefork.fr/restaurant/ruby-r842502",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }}
                  style={styles.outlineBtnDark}
                >
                  Voir les disponibilités
                </button>
              </div>
            </div>

            <ReservationForm
              form={form}
              onChange={handleChange}
              smsHref={smsHref}
              phoneNumber={rubyData.phoneNumber}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={styles.infoPanel}>
              <h3 style={{ fontSize: 24, marginTop: 0, marginBottom: 18 }}>Informations pratiques</h3>
              <div style={{ display: "grid", gap: 12, color: "#374151" }}>
                <p><strong>Adresse :</strong> {rubyData.address}</p>
                <p><strong>Téléphone :</strong> {rubyData.phoneDisplay}</p>
                <p><strong>Jours d’ouverture :</strong> {rubyData.openingDays}</p>
                <p><strong>Horaires :</strong> {rubyData.openingHours}</p>
                <p><strong>Menu déjeuner :</strong> 23€ / 28€</p>
                <p><strong>Happy hour :</strong> 17h – 20h à 5€</p>
              </div>
            </div>

            <div style={{ ...styles.infoPanel, padding: 14 }}>
              <div
                style={{
                  height: 320,
                  borderRadius: 22,
                  backgroundImage: `url(${rubyData.gallery[2]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {showFullMenu ? (
        <section id="carte" style={{ ...styles.section, paddingTop: 0 }}>
          <SectionTitle
            eyebrow="La carte complète"
            title="Toute la carte du restaurant"
            text="Entrées, salades, pâtes, viandes, poissons, desserts, cocktails, vins et happy hour intégrés au site."
          />

          <div style={styles.menuTopRow}>
            <div style={styles.greenPanel}>
              <SectionTitle
                eyebrow="Le midi"
                title={rubyData.lunchMenu.title}
                text={rubyData.lunchMenu.note}
                light
              />
              <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
                {rubyData.lunchMenu.options.map((option) => (
                  <div
                    key={option}
                    style={{
                      borderRadius: 18,
                      background: "rgba(255,255,255,0.1)",
                      padding: "16px 18px",
                      fontWeight: 600,
                    }}
                  >
                    {option}
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.whitePanel}>
              <SectionTitle
                eyebrow="Après-midi"
                title={rubyData.happyHour.title}
                text={rubyData.happyHour.hours}
              />
              <div style={{ display: "grid", gap: 12, marginTop: 24 }}>
                {rubyData.happyHour.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      borderRadius: 18,
                      background: "#f6f1e6",
                      padding: "16px 18px",
                      fontWeight: 600,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <MenuSection title="À partager & entrées" items={rubyData.menuSections.entrees} />
          <MenuSection title="Grandes salades" items={rubyData.menuSections.salades} />
          <MenuSection title="Nos pâtes" items={rubyData.menuSections.pates} columns={2} />
          <MenuSection title="Nos viandes" items={rubyData.menuSections.viandes} />
          <MenuSection title="Nos poissons" items={rubyData.menuSections.poissons} columns={2} />
          <MenuSection
            title="Menu enfant & suppléments"
            items={[...rubyData.menuSections.kids, ...rubyData.menuSections.supplements]}
            columns={2}
          />
          <MenuSection title="Les desserts" items={rubyData.menuSections.desserts} />
          <MenuSection title="Plaisirs glacés" items={rubyData.menuSections.glaces} columns={2} />
          <MenuSection title="Cocktails" items={rubyData.menuSections.cocktails} />
          <MenuSection title="Boissons fraîches" items={rubyData.menuSections.softs} columns={2} />
          <MenuSection title="Vins blancs" items={rubyData.menuSections.vins.blancs} columns={2} />
          <MenuSection title="Vins rosés" items={rubyData.menuSections.vins.roses} columns={2} />
          <MenuSection title="Vins rouges" items={rubyData.menuSections.vins.rouges} columns={2} />
        </section>
      ) : null}
    </div>
  );
}















