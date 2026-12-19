import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Engineering",
      institute: "Bharati Vidyapeeth Deemed University, Pune",
      duration: "Aug 2022 - Jun 2026",
      status: "Completed",
    },

    {
      degree: "Higher Secondary Education (PCM)",
      institute: "Maharaja Agarsain Public School (CBSE)| New Delhi",
      duration: "Apr 2020 - Mar 2022",
      status: "Completed",
    },
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.28,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: -120 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: -80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 1.1,
        ease: "easeOut",
      }}
      className="bg-[#e5ecfb] px-[6%] md:px-[10%] py-20 md:py-24"
    >
      <h2 className="flex items-center justify-center gap-3 text-center text-[2.8rem] md:text-[4rem] font-bold">
        <FaGraduationCap />
        My
        <span className="text-[#7303a7]">Education</span>
      </h2>
      <p className="mt-5 text-center text-[1.4rem] md:text-[1.6rem] italic leading-[1.8] text-[#555]">
        Education is not the learning of facts, but the training of the mind to
        think.
      </p>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-14 flex flex-col gap-8"
      >
        {education.map((edu) => (
          <motion.div
            variants={item}
            key={edu.degree}
            className="rounded-4xl bg-white p-7 md:p-10 shadow-[0_5px_18px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
          >
            <h3 className="text-[1.8rem] md:text-[2.4rem] font-bold text-[#012970] leading-normal">
              {edu.degree}
            </h3>

            <p className="mt-4 text-[1.5rem] md:text-[1.8rem] font-semibold text-[#444] leading-[1.7]">
              {edu.institute}
            </p>

            <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-[1.5rem] md:text-[1.6rem] font-bold text-[#226d00]">
                {edu.duration}
              </p>

              <span className="w-fit rounded-full bg-[#7303a7] px-5 py-2 text-[1.2rem] md:text-[1.3rem] font-semibold text-white">
                {edu.status}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default Education;
