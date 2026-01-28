const TestimonialFooter = () => {
  return (
    <section className="bg-[#161C28] text-white pt-24">

      {/* ================= TESTIMONIAL + FORM ================= */}
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 pb-24">

        {/* LEFT */}
        <div className="space-y-6">
          <h2 className="text-5xl text-white font-bold leading-tight">
            People are Saying <br /> About Do With
          </h2>

          <p className="text-text-muted max-w-lg">
            Everything you need to accept payment and grow<br /> your money or manage
            anywhere on planet
          </p>

          <p className="text-7xl px-4 py-2 text-white rounded-xl font-semibold">
        //
          </p>

          {/* Testimonial Card */}
          <div className="rounded-3xl  mt-10 ">
            <p className="text-text-muted leading-relaxed">
              I am very helped by this E-wallet application, my<br /> days are very
              easy to use this application and its very<br /> helpful in my life, even
              I can pay in a short time 😍
              <p className="mt-6 text-center font-semibold text-primary">
              — Aria Zinanrio
            </p>
            </p>

            
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div className="bg-[#1E2536] p-10 rounded-3xl shadow-xl">
            <div className="max-w-md mx-auto">
                <img src="/Images/DB.svg" alt="Avatar" className="w-16 h-16 mx-auto mb-4 rounded-full" />
            </div>
          <h3 className="text-2xl text-center font-semibold mb-6">
            Get Started
          </h3>

          <form className="space-y-5">
            <label className="block text-md font-medium">
              Full Name
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-4 rounded-lg bg-white text-text-muted border border-gray-700 outline-none"
            />
            <label className="block text-md font-medium">
              Message
            </label>
            <textarea
              rows={3}
              placeholder="What are you say ?"
              className="w-full p-4 rounded-lg bg-white text-text-muted border border-gray-700 outline-none"
            />

            <button className="cursor-pointer w-full bg-primary py-4 mb-0 rounded-xl font-semibold">
              Request Demo
            </button>

            <p className="cursor-pointer text-end text-white text-sm">
              or <span className="text-text-muted font-semibold">Start Free Trial</span>
            </p>
          </form>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="">

        <div className="mx-auto py-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">

          {/* BRAND */}
          <div>
            <h3 className="text-3xl font-bold text-primary mb-4">
              Biccas
            </h3>

            <p className="text-gray-400 mb-6">
              Get started now try our product
            </p>

            <input
              type="email"
              placeholder="Enter your email here"
              className="w-full p-3 rounded-lg bg-[#161C28] border border-gray-700 outline-none"
            />
          </div>

          {/* Support */}
          <FooterCol
            title="Support"
            links={[
              "Help and Solution",
              "Help centre",
              "Talk to support",
            ]}
          />

          {/* Product */}
          <FooterCol
            title="Product"
            links={[
              "Get started",
              "Update",
              "Account information",
              "Security",
            ]}
          />

          {/* About */}
          <FooterCol
            title="About"
            links={[
              "System status",
              "Beta test",
              "Contact us",
              "Covid response",
            ]}
          />

          {/* Pricing */}
          <FooterCol
            title="Pricing product"
            links={[
              "Support docs",
            ]}
          />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between text-gray-400 text-sm gap-4">
            <p>© 2022 Biccas Inc. Copyright and rights reserved</p>

            <div className="flex gap-6">
              <span>Terms and Conditions</span>
              <span>Privacy Policy</span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default TestimonialFooter;

const FooterCol = ({ title, links }) => {
  return (
    <div>
      <h4 className="font-semibold mb-4">{title}</h4>

      <ul className="space-y-2 text-gray-400">
        {links.map((item, i) => (
          <li key={i} className="hover:text-white cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
