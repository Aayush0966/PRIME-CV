import AboutForm from "./AboutForm";

const AboutSection = ({ changeMenu }: { changeMenu: (id: number) => void }) => {

  return (
    <div className="w-full min-h-screen p-2 sm:p-4">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Header Section */}
        <div className="space-y-2 px-2 sm:px-0">
          <h1 className="text-2xl font-bold text-primary">
            Personal Information
          </h1>
          <p className="text-secondary dark:text-gray-400">
            Let&apos;s start with your basic information to create a great first impression.
          </p>
        </div>

        {/* Main Form */}
        <AboutForm changeMenu={changeMenu}  />
      </div>
    </div>
  );
};

export default AboutSection;
