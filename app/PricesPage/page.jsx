import TopSection from "../components/topSection";

const packages = [
  {
    name: "Design to app",
    desc: "You have a Figma file or a prototype and need it to work. I build it in Next.js, match the design, wire the API, add login and deploy it to your domain. You get the repository and a walkthrough of how to run it.",
    meta: "2–3 weeks · from $250",
  },
  {
    name: "Booking or ordering system",
    desc: "Appointments, tables, orders or course seats: real availability, checkout, confirmation emails, and an admin panel so you can run it without me. I can take Stripe, or Paymob if you are collecting in Egypt.",
    meta: "3–4 weeks · from $400",
  },
  {
    name: "Fix or finish an existing app",
    desc: "A React or Node project that is half done, broken, or slow. I read the code, tell you what is wrong in plain language, and quote per task before touching anything.",
    meta: "From $80 per task · or $12 an hour",
  },
];

function PricesPage() {
  return (
    <section className="prices" id="prices">
      <TopSection title="Prices" desc="What It Costs" />
      <div className="wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {
          packages.map((p) => (
            <article key={p.name} className="card items-start">
              <h3 className="mb-4">{p.name}</h3>
              <p className="text-light text-[14px] mb-5">{p.desc}</p>
              <small className="text-primary text-[13px] mt-auto">{p.meta}</small>
            </article>
          ))
        }
      </div>
      <p className="wrapper text-center text-light text-[14px] mt-8">
        Fixed scope and fixed price, agreed in writing before I start. Send the four details below and you get a plan and a price within 12 hours, Cairo time.
      </p>
    </section>
  );
}

export default PricesPage;
