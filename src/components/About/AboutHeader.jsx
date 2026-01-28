const AboutHeader = () => {
  return (
    <div className="bg-brand-gradient page-container min-h-screen flex flex-col justify-center">
      <div className="mx-auto max-w-4xl w-full">
        <h1 className="text-[50px] md:text-[60px] leading-[70px] font-bold text-text-active mb-6">
          About Taskio
        </h1>
        <p className="text-xl text-text-muted mb-8">
          We're on a mission to transform the way people work and collaborate globally.
        </p>
        <p className="text-lg text-text-muted leading-relaxed">
          Founded in 2020, Taskio Dashboard has grown into a trusted productivity platform
          used by millions of people worldwide. We believe that great tools can unlock human
          potential and help teams achieve extraordinary things.
        </p>
      </div>
    </div>
  );
};

export default AboutHeader;
